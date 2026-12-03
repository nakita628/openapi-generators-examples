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

export function getApisAdmissionregistrationK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/admissionregistration.k8s.io/v1/'] as const
}

export function getApisAdmissionregistrationK8sIoV1IndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAdmissionregistrationK8sIoV1IndexQueryKey>
  >({
    queryKey: getApisAdmissionregistrationK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAdmissionregistrationK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1IndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAdmissionregistrationK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1IndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesQueryKey(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies',
    keyArgs,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesQueryKey>
  >({
    queryKey: getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.mutatingadmissionpolicies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies',
    'POST',
  ] as const
}

export function getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.mutatingadmissionpolicies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
          >[0]
          options?: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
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
    getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.mutatingadmissionpolicies.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
          >[0]
          options?: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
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
    getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameQueryKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/{name}',
    params,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameQueryKey>
  >({
    queryKey: getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingadmissionpolicies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/{name}',
    'PUT',
  ] as const
}

export function getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingadmissionpolicies(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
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
    getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingadmissionpolicies(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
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
    getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationOptions<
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

export function getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingadmissionpolicies(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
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
    getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsQueryKey(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
    keyArgs,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsQueryKey>
  >({
    queryKey: getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.mutatingadmissionpolicybindings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicybindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicybindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
    'POST',
  ] as const
}

export function getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.mutatingadmissionpolicybindings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicybindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
          >[0]
          options?: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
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
    getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.mutatingadmissionpolicybindings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicybindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
          >[0]
          options?: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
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
    getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameQueryKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/{name}',
    params,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameQueryKey
    >
  >({
    queryKey:
      getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingadmissionpolicybindings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/{name}',
    'PUT',
  ] as const
}

export function getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingadmissionpolicybindings(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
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
    getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingadmissionpolicybindings(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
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
    getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationOptions<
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

export function getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingadmissionpolicybindings(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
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
    getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsQueryKey(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations',
    keyArgs,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsQueryKey>
  >({
    queryKey: getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.mutatingwebhookconfigurations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1Mutatingwebhookconfigurations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1Mutatingwebhookconfigurations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations',
    'POST',
  ] as const
}

export function getPostApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.mutatingwebhookconfigurations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAdmissionregistrationK8sIoV1Mutatingwebhookconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
          >[0]
          options?: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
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
    getPostApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.mutatingwebhookconfigurations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1Mutatingwebhookconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
          >[0]
          options?: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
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
    getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameQueryKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/{name}',
    params,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameQueryKey>
  >({
    queryKey: getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingwebhookconfigurations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/{name}',
    'PUT',
  ] as const
}

export function getPutApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingwebhookconfigurations(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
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
    getPutApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingwebhookconfigurations(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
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
    getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationOptions<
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

export function getPatchApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingwebhookconfigurations(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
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
    getPatchApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesQueryKey(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies',
    keyArgs,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesQueryKey>
  >({
    queryKey: getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.validatingadmissionpolicies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1Validatingadmissionpolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1Validatingadmissionpolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies',
    'POST',
  ] as const
}

export function getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.validatingadmissionpolicies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAdmissionregistrationK8sIoV1Validatingadmissionpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
          >[0]
          options?: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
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
    getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.validatingadmissionpolicies.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1Validatingadmissionpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
          >[0]
          options?: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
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
    getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameQueryKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}',
    params,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameQueryKey>
  >({
    queryKey: getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}',
    'PUT',
  ] as const
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicies(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
    getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicies(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
    getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationOptions<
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

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicies(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
    getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusQueryKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}/status',
    params,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
    >['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusQueryKey
    >
  >({
    queryKey:
      getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicies(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}/status',
    'PUT',
  ] as const
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicies(params)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['status']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
            >['status']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
    getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusMutationOptions<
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

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicies(params)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['status']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
            >['status']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
    getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsQueryKey(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
    keyArgs,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsQueryKey>
  >({
    queryKey: getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.validatingadmissionpolicybindings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1Validatingadmissionpolicybindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1Validatingadmissionpolicybindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
    'POST',
  ] as const
}

export function getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.validatingadmissionpolicybindings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAdmissionregistrationK8sIoV1Validatingadmissionpolicybindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
          >[0]
          options?: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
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
    getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.validatingadmissionpolicybindings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1Validatingadmissionpolicybindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
          >[0]
          options?: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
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
    getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameQueryKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/{name}',
    params,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameQueryKey
    >
  >({
    queryKey:
      getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicybindings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/{name}',
    'PUT',
  ] as const
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicybindings(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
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
    getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicybindings(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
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
    getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationOptions<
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

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicybindings(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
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
    getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsQueryKey(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
    keyArgs,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsQueryKey>
  >({
    queryKey: getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.validatingwebhookconfigurations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1Validatingwebhookconfigurations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1Validatingwebhookconfigurations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
    'POST',
  ] as const
}

export function getPostApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.validatingwebhookconfigurations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAdmissionregistrationK8sIoV1Validatingwebhookconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
          >[0]
          options?: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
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
    getPostApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.validatingwebhookconfigurations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1Validatingwebhookconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
          >[0]
          options?: Parameters<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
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
    getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameQueryKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/{name}',
    params,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameQueryKey
    >
  >({
    queryKey:
      getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingwebhookconfigurations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/{name}',
    'PUT',
  ] as const
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingwebhookconfigurations(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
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
    getPutApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingwebhookconfigurations(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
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
    getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationOptions<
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

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingwebhookconfigurations(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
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
    getPatchApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesQueryKey() {
  return ['apis', '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicies'] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesQueryKey>
  >({
    queryKey: getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.watch.mutatingadmissionpolicies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesNameQueryKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicies/{name}',
    params,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesNameQueryKey>
  >({
    queryKey: getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
        .mutatingadmissionpolicies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsQueryKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicybindings',
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsQueryKey
    >
  >({
    queryKey: getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.watch.mutatingadmissionpolicybindings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsNameQueryKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicybindings/{name}',
    params,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsNameQueryKey
    >
  >({
    queryKey:
      getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
        .mutatingadmissionpolicybindings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsQueryKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingwebhookconfigurations',
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsQueryKey>
  >({
    queryKey: getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.watch.mutatingwebhookconfigurations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsNameQueryKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingwebhookconfigurations/{name}',
    params,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsNameQueryKey
    >
  >({
    queryKey:
      getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
        .mutatingwebhookconfigurations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesQueryKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicies',
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesQueryKey>
  >({
    queryKey: getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.watch.validatingadmissionpolicies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesNameQueryKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicies/{name}',
    params,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesNameQueryKey
    >
  >({
    queryKey:
      getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
        .validatingadmissionpolicies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsQueryKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicybindings',
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsQueryKey
    >
  >({
    queryKey: getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.watch.validatingadmissionpolicybindings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsNameQueryKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicybindings/{name}',
    params,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsNameQueryKey
    >
  >({
    queryKey:
      getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
        .validatingadmissionpolicybindings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsQueryKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/validatingwebhookconfigurations',
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsQueryKey
    >
  >({
    queryKey: getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.watch.validatingwebhookconfigurations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsNameQueryKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/validatingwebhookconfigurations/{name}',
    params,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsNameQueryKey
    >
  >({
    queryKey:
      getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
        .validatingwebhookconfigurations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsNameQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
