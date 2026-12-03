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

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV1CertificatesMutationKey() {
  return ['v1', '/v1/certificates', 'POST'] as const
}

export function getPostV1CertificatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.certificates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.certificates.post>[0]
      options?: Parameters<typeof client.v1.certificates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.certificates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Certificates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.certificates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.certificates.post>[0]
          options?: Parameters<typeof client.v1.certificates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CertificatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CertificatesValidateMutationKey() {
  return ['v1', '/v1/certificates/validate', 'POST'] as const
}

export function getPostV1CertificatesValidateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.certificates.validate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.certificates.validate.post>[0]
      options?: Parameters<typeof client.v1.certificates.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.certificates.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CertificatesValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.certificates.validate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.certificates.validate.post>[0]
          options?: Parameters<typeof client.v1.certificates.validate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CertificatesValidateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CertificatesCertificateIdQueryKey(
  params: Parameters<typeof client.v1.certificates>[0],
) {
  return ['v1', '/v1/certificates/{certificateId}', params] as const
}

export function getV1CertificatesCertificateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: Parameters<ReturnType<typeof client.v1.certificates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CertificatesCertificateIdQueryKey>
  >({
    queryKey: getV1CertificatesCertificateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .certificates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CertificatesCertificateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CertificatesCertificateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CertificatesCertificateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CertificatesCertificateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CertificatesCertificateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CertificatesCertificateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1CertificatesCertificateIdActionsQueryKey(
  params: Parameters<typeof client.v1.certificates>[0],
) {
  return ['v1', '/v1/certificates/{certificateId}/actions', params] as const
}

export function getV1CertificatesCertificateIdActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: Parameters<ReturnType<typeof client.v1.certificates>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CertificatesCertificateIdActionsQueryKey>
  >({
    queryKey: getV1CertificatesCertificateIdActionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .certificates(params)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CertificatesCertificateIdActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CertificatesCertificateIdActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CertificatesCertificateIdActionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CertificatesCertificateIdActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CertificatesCertificateIdActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CertificatesCertificateIdActionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1CertificatesCertificateIdCallbackQueryKey(
  params: Parameters<typeof client.v1.certificates>[0],
) {
  return ['v1', '/v1/certificates/{certificateId}/callback', params] as const
}

export function getV1CertificatesCertificateIdCallbackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CertificatesCertificateIdCallbackQueryKey>
  >({
    queryKey: getV1CertificatesCertificateIdCallbackQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .certificates(params)
        .callback.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CertificatesCertificateIdCallback<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CertificatesCertificateIdCallbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CertificatesCertificateIdCallbackQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CertificatesCertificateIdCallback<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CertificatesCertificateIdCallbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CertificatesCertificateIdCallbackQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1CertificatesCertificateIdCallbackMutationKey() {
  return ['v1', '/v1/certificates/{certificateId}/callback', 'PUT'] as const
}

export function getPutV1CertificatesCertificateIdCallbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.certificates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['put']>[0]
      options: Parameters<ReturnType<typeof client.v1.certificates>['callback']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CertificatesCertificateIdCallbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.certificates(params).callback.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1CertificatesCertificateIdCallback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['put']>[0]
          options: Parameters<ReturnType<typeof client.v1.certificates>['callback']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1CertificatesCertificateIdCallbackMutationOptions<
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

export function getDeleteV1CertificatesCertificateIdCallbackMutationKey() {
  return ['v1', '/v1/certificates/{certificateId}/callback', 'DELETE'] as const
}

export function getDeleteV1CertificatesCertificateIdCallbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.certificates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CertificatesCertificateIdCallbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.certificates(params).callback.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1CertificatesCertificateIdCallback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1CertificatesCertificateIdCallbackMutationOptions<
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

export function getPostV1CertificatesCertificateIdCancelMutationKey() {
  return ['v1', '/v1/certificates/{certificateId}/cancel', 'POST'] as const
}

export function getPostV1CertificatesCertificateIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.certificates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.certificates>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.certificates>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesCertificateIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.certificates(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CertificatesCertificateIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.certificates>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.certificates>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CertificatesCertificateIdCancelMutationOptions<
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

export function getV1CertificatesCertificateIdDownloadQueryKey(
  params: Parameters<typeof client.v1.certificates>[0],
) {
  return ['v1', '/v1/certificates/{certificateId}/download', params] as const
}

export function getV1CertificatesCertificateIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: Parameters<ReturnType<typeof client.v1.certificates>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CertificatesCertificateIdDownloadQueryKey>
  >({
    queryKey: getV1CertificatesCertificateIdDownloadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .certificates(params)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CertificatesCertificateIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CertificatesCertificateIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CertificatesCertificateIdDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CertificatesCertificateIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CertificatesCertificateIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CertificatesCertificateIdDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1CertificatesCertificateIdEmailHistoryQueryKey(
  params: Parameters<typeof client.v1.certificates>[0],
) {
  return ['v1', '/v1/certificates/{certificateId}/email/history', params] as const
}

export function getV1CertificatesCertificateIdEmailHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: Parameters<ReturnType<typeof client.v1.certificates>['email']['history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CertificatesCertificateIdEmailHistoryQueryKey>
  >({
    queryKey: getV1CertificatesCertificateIdEmailHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .certificates(params)
        .email.history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CertificatesCertificateIdEmailHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CertificatesCertificateIdEmailHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['email']['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CertificatesCertificateIdEmailHistoryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CertificatesCertificateIdEmailHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CertificatesCertificateIdEmailHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['email']['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CertificatesCertificateIdEmailHistoryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1CertificatesCertificateIdEmailResendEmailAddressMutationKey() {
  return ['v1', '/v1/certificates/{certificateId}/email/resend/{emailAddress}', 'POST'] as const
}

export function getPostV1CertificatesCertificateIdEmailResendEmailAddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  params2: Parameters<ReturnType<typeof client.v1.certificates>['email']['resend']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesCertificateIdEmailResendEmailAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .certificates(params)
        .email.resend(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CertificatesCertificateIdEmailResendEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  params2: Parameters<ReturnType<typeof client.v1.certificates>['email']['resend']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']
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
  const mutationDefaults = getPostV1CertificatesCertificateIdEmailResendEmailAddressMutationOptions<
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

export function getPostV1CertificatesCertificateIdEmailEmailIdResendMutationKey() {
  return ['v1', '/v1/certificates/{certificateId}/email/{emailId}/resend', 'POST'] as const
}

export function getPostV1CertificatesCertificateIdEmailEmailIdResendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  params2: Parameters<ReturnType<typeof client.v1.certificates>['email']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesCertificateIdEmailEmailIdResendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .certificates(params)
        .email(params2)
        .resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CertificatesCertificateIdEmailEmailIdResend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  params2: Parameters<ReturnType<typeof client.v1.certificates>['email']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']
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
  const mutationDefaults = getPostV1CertificatesCertificateIdEmailEmailIdResendMutationOptions<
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

export function getPostV1CertificatesCertificateIdEmailEmailIdResendEmailAddressMutationKey() {
  return [
    'v1',
    '/v1/certificates/{certificateId}/email/{emailId}/resend/{emailAddress}',
    'POST',
  ] as const
}

export function getPostV1CertificatesCertificateIdEmailEmailIdResendEmailAddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  params2: Parameters<ReturnType<typeof client.v1.certificates>['email']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesCertificateIdEmailEmailIdResendEmailAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .certificates(params)
        .email(params2)
        .resend(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CertificatesCertificateIdEmailEmailIdResendEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  params2: Parameters<ReturnType<typeof client.v1.certificates>['email']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']
            >['post']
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
    getPostV1CertificatesCertificateIdEmailEmailIdResendEmailAddressMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CertificatesCertificateIdReissueMutationKey() {
  return ['v1', '/v1/certificates/{certificateId}/reissue', 'POST'] as const
}

export function getPostV1CertificatesCertificateIdReissueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['reissue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.certificates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['reissue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.certificates>['reissue']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.certificates>['reissue']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesCertificateIdReissueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.certificates(params).reissue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CertificatesCertificateIdReissue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['reissue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['reissue']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.certificates>['reissue']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.certificates>['reissue']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CertificatesCertificateIdReissueMutationOptions<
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

export function getPostV1CertificatesCertificateIdRenewMutationKey() {
  return ['v1', '/v1/certificates/{certificateId}/renew', 'POST'] as const
}

export function getPostV1CertificatesCertificateIdRenewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['renew']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.certificates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['renew']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.certificates>['renew']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.certificates>['renew']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesCertificateIdRenewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.certificates(params).renew.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CertificatesCertificateIdRenew<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['renew']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['renew']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.certificates>['renew']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.certificates>['renew']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CertificatesCertificateIdRenewMutationOptions<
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

export function getPostV1CertificatesCertificateIdRevokeMutationKey() {
  return ['v1', '/v1/certificates/{certificateId}/revoke', 'POST'] as const
}

export function getPostV1CertificatesCertificateIdRevokeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.certificates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['revoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.certificates>['revoke']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.certificates>['revoke']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesCertificateIdRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.certificates(params).revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CertificatesCertificateIdRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['revoke']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.certificates>['revoke']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.certificates>['revoke']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CertificatesCertificateIdRevokeMutationOptions<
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

export function getV1CertificatesCertificateIdSiteSealQueryKey(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: Parameters<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/certificates/{certificateId}/siteSeal', params, keyArgs] as const
}

export function getV1CertificatesCertificateIdSiteSealQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: Parameters<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CertificatesCertificateIdSiteSealQueryKey>
  >({
    queryKey: getV1CertificatesCertificateIdSiteSealQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .certificates(params)
        .siteSeal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CertificatesCertificateIdSiteSeal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CertificatesCertificateIdSiteSealQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CertificatesCertificateIdSiteSealQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CertificatesCertificateIdSiteSeal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CertificatesCertificateIdSiteSealQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CertificatesCertificateIdSiteSealQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1CertificatesCertificateIdVerifyDomainControlMutationKey() {
  return ['v1', '/v1/certificates/{certificateId}/verifyDomainControl', 'POST'] as const
}

export function getPostV1CertificatesCertificateIdVerifyDomainControlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.certificates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesCertificateIdVerifyDomainControlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .certificates(params)
        .verifyDomainControl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CertificatesCertificateIdVerifyDomainControl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']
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
  const mutationDefaults = getPostV1CertificatesCertificateIdVerifyDomainControlMutationOptions<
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

export function getV2CertificatesQueryKey(
  options: Parameters<typeof client.v2.certificates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/certificates', keyArgs] as const
}

export function getV2CertificatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.certificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.certificates.get>>['error'], null>,
>(options: Parameters<typeof client.v2.certificates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.certificates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CertificatesQueryKey>
  >({
    queryKey: getV2CertificatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.certificates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Certificates<
  TData = Extract<Awaited<ReturnType<typeof client.v2.certificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.certificates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.certificates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.certificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2CertificatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Certificates<
  TData = Extract<Awaited<ReturnType<typeof client.v2.certificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.certificates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.certificates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.certificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2CertificatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2CertificatesDownloadQueryKey(
  options: Parameters<typeof client.v2.certificates.download.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/certificates/download', keyArgs] as const
}

export function getV2CertificatesDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.certificates.download.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.certificates.download.get>>['error'], null>,
>(options: Parameters<typeof client.v2.certificates.download.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.certificates.download.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CertificatesDownloadQueryKey>
  >({
    queryKey: getV2CertificatesDownloadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.certificates.download.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2CertificatesDownload<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.certificates.download.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.certificates.download.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.certificates.download.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CertificatesDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.certificates.download.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2CertificatesDownloadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2CertificatesDownload<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.certificates.download.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.certificates.download.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.certificates.download.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CertificatesDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.certificates.download.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2CertificatesDownloadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2CustomersCustomerIdCertificatesQueryKey(
  params: Parameters<typeof client.v2.customers>[0],
  options?: Parameters<ReturnType<typeof client.v2.customers>['certificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/{customerId}/certificates', params, keyArgs] as const
}

export function getV2CustomersCustomerIdCertificatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: Parameters<ReturnType<typeof client.v2.customers>['certificates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdCertificatesQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdCertificatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .certificates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersCustomerIdCertificates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers>['certificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CustomersCustomerIdCertificatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerIdCertificates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers>['certificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdCertificatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingQueryKey(
  params: Parameters<typeof client.v2.customers>[0],
) {
  return [
    'v2',
    '/v2/customers/{customerId}/certificates/acme/externalAccountBinding',
    params,
  ] as const
}

export function getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.customers
        >['certificates']['acme']['externalAccountBinding']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.customers
        >['certificates']['acme']['externalAccountBinding']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.customers>['certificates']['acme']['externalAccountBinding']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v2.customers
          >['certificates']['acme']['externalAccountBinding']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .certificates.acme.externalAccountBinding.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersCustomerIdCertificatesAcmeExternalAccountBinding<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.customers
        >['certificates']['acme']['externalAccountBinding']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.customers
        >['certificates']['acme']['externalAccountBinding']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.customers
              >['certificates']['acme']['externalAccountBinding']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.v2.customers
      >['certificates']['acme']['externalAccountBinding']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerIdCertificatesAcmeExternalAccountBinding<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.customers
        >['certificates']['acme']['externalAccountBinding']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.customers
        >['certificates']['acme']['externalAccountBinding']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.customers
              >['certificates']['acme']['externalAccountBinding']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.v2.customers
      >['certificates']['acme']['externalAccountBinding']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomersCustomerIdCertificatesCertificateIdQueryKey(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
) {
  return ['v2', '/v2/customers/{customerId}/certificates/{certificateId}', params, params2] as const
}

export function getV2CustomersCustomerIdCertificatesCertificateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdCertificatesCertificateIdQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdCertificatesCertificateIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .certificates(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersCustomerIdCertificatesCertificateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdCertificatesCertificateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CustomersCustomerIdCertificatesCertificateIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerIdCertificatesCertificateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdCertificatesCertificateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdCertificatesCertificateIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsQueryKey(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
) {
  return [
    'v2',
    '/v2/customers/{customerId}/certificates/{certificateId}/domainVerifications',
    params,
    params2,
  ] as const
}

export function getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['certificates']
        >['domainVerifications']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['certificates']
        >['domainVerifications']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.customers>['certificates']
          >['domainVerifications']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .certificates(params2)
        .domainVerifications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersCustomerIdCertificatesCertificateIdDomainVerifications<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['certificates']
        >['domainVerifications']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['certificates']
        >['domainVerifications']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.customers>['certificates']
              >['domainVerifications']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.customers>['certificates']
      >['domainVerifications']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerIdCertificatesCertificateIdDomainVerifications<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['certificates']
        >['domainVerifications']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['certificates']
        >['domainVerifications']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.customers>['certificates']
              >['domainVerifications']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.customers>['certificates']
      >['domainVerifications']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainQueryKey(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
  >[0],
) {
  return [
    'v2',
    '/v2/customers/{customerId}/certificates/{certificateId}/domainVerifications/{domain}',
    params,
    params2,
    params3,
  ] as const
}

export function getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.customers>['certificates']
            >['domainVerifications']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainQueryKey
    >
  >({
    queryKey: getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .certificates(params2)
        .domainVerifications(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomain<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.customers>['certificates']
                >['domainVerifications']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomain<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.customers>['certificates']
                >['domainVerifications']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
