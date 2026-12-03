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

export function getApisStoragemigrationK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/storagemigration.k8s.io/v1/'] as const
}

export function getApisStoragemigrationK8sIoV1IndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisStoragemigrationK8sIoV1IndexQueryKey>
  >({
    queryKey: getApisStoragemigrationK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['storagemigration.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisStoragemigrationK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisStoragemigrationK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisStoragemigrationK8sIoV1IndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisStoragemigrationK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisStoragemigrationK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisStoragemigrationK8sIoV1IndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisStoragemigrationK8sIoV1StorageversionmigrationsQueryKey(
  options?: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/storagemigration.k8s.io/v1/storageversionmigrations', keyArgs] as const
}

export function getApisStoragemigrationK8sIoV1StorageversionmigrationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisStoragemigrationK8sIoV1StorageversionmigrationsQueryKey>
  >({
    queryKey: getApisStoragemigrationK8sIoV1StorageversionmigrationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'storagemigration.k8s.io'
      ].v1.storageversionmigrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisStoragemigrationK8sIoV1Storageversionmigrations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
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
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisStoragemigrationK8sIoV1StorageversionmigrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisStoragemigrationK8sIoV1StorageversionmigrationsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisStoragemigrationK8sIoV1Storageversionmigrations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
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
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisStoragemigrationK8sIoV1StorageversionmigrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisStoragemigrationK8sIoV1StorageversionmigrationsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisStoragemigrationK8sIoV1StorageversionmigrationsMutationKey() {
  return ['apis', '/apis/storagemigration.k8s.io/v1/storageversionmigrations', 'POST'] as const
}

export function getPostApisStoragemigrationK8sIoV1StorageversionmigrationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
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
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisStoragemigrationK8sIoV1StorageversionmigrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'storagemigration.k8s.io'
      ].v1.storageversionmigrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisStoragemigrationK8sIoV1Storageversionmigrations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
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
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
          >[0]
          options?: Parameters<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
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
    getPostApisStoragemigrationK8sIoV1StorageversionmigrationsMutationOptions<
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

export function getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsMutationKey() {
  return ['apis', '/apis/storagemigration.k8s.io/v1/storageversionmigrations', 'DELETE'] as const
}

export function getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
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
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'storagemigration.k8s.io'
      ].v1.storageversionmigrations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisStoragemigrationK8sIoV1Storageversionmigrations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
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
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
          >[0]
          options?: Parameters<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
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
    getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsMutationOptions<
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

export function getApisStoragemigrationK8sIoV1StorageversionmigrationsNameQueryKey(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
) {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    params,
  ] as const
}

export function getApisStoragemigrationK8sIoV1StorageversionmigrationsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisStoragemigrationK8sIoV1StorageversionmigrationsNameQueryKey>
  >({
    queryKey: getApisStoragemigrationK8sIoV1StorageversionmigrationsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['storagemigration.k8s.io'].v1
        .storageversionmigrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisStoragemigrationK8sIoV1StorageversionmigrationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisStoragemigrationK8sIoV1StorageversionmigrationsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisStoragemigrationK8sIoV1StorageversionmigrationsNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisStoragemigrationK8sIoV1StorageversionmigrationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisStoragemigrationK8sIoV1StorageversionmigrationsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisStoragemigrationK8sIoV1StorageversionmigrationsNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationKey() {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    'PUT',
  ] as const
}

export function getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storagemigration.k8s.io'].v1
        .storageversionmigrations(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisStoragemigrationK8sIoV1StorageversionmigrationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
    getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationOptions<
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

export function getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationKey() {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storagemigration.k8s.io'].v1
        .storageversionmigrations(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
    getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationOptions<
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

export function getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationKey() {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storagemigration.k8s.io'].v1
        .storageversionmigrations(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisStoragemigrationK8sIoV1StorageversionmigrationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
    getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationOptions<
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

export function getApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusQueryKey(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
) {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}/status',
    params,
  ] as const
}

export function getApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
    >['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusQueryKey>
  >({
    queryKey: getApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['storagemigration.k8s.io'].v1
        .storageversionmigrations(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}/status',
    'PUT',
  ] as const
}

export function getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storagemigration.k8s.io'].v1
        .storageversionmigrations(params)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['status']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
            >['status']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
    getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusMutationOptions<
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

export function getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storagemigration.k8s.io'].v1
        .storageversionmigrations(params)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['status']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
            >['status']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
    getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusMutationOptions<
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

export function getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsQueryKey() {
  return ['apis', '/apis/storagemigration.k8s.io/v1/watch/storageversionmigrations'] as const
}

export function getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsQueryKey>
  >({
    queryKey: getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'storagemigration.k8s.io'
      ].v1.watch.storageversionmigrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisStoragemigrationK8sIoV1WatchStorageversionmigrations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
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
              (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisStoragemigrationK8sIoV1WatchStorageversionmigrations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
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
              (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsNameQueryKey(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
  >[0],
) {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/watch/storageversionmigrations/{name}',
    params,
  ] as const
}

export function getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsNameQueryKey>
  >({
    queryKey: getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['storagemigration.k8s.io'].v1.watch
        .storageversionmigrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisStoragemigrationK8sIoV1WatchStorageversionmigrationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisStoragemigrationK8sIoV1WatchStorageversionmigrationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
