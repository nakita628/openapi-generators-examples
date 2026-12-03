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

export function getPutV1AddressesRecognizeMutationKey() {
  return ['v1', '/v1/addresses/recognize', 'PUT'] as const
}

export function getPutV1AddressesRecognizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.addresses.recognize.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.addresses.recognize.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.addresses.recognize.put>[0]
      options?: Parameters<typeof client.v1.addresses.recognize.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AddressesRecognizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.addresses.recognize.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AddressesRecognize<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.addresses.recognize.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.addresses.recognize.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.addresses.recognize.put>[0]
          options?: Parameters<typeof client.v1.addresses.recognize.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1AddressesRecognizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AddressesValidateMutationKey() {
  return ['v1', '/v1/addresses/validate', 'POST'] as const
}

export function getPostV1AddressesValidateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.addresses.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.addresses.validate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.addresses.validate.post>[0]
      options?: Parameters<typeof client.v1.addresses.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AddressesValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.addresses.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AddressesValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.addresses.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.addresses.validate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.addresses.validate.post>[0]
          options?: Parameters<typeof client.v1.addresses.validate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AddressesValidateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BatchesQueryKey(options?: Parameters<typeof client.v1.batches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/batches', keyArgs] as const
}

export function getV1BatchesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batches.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.batches.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1BatchesQueryKey>
  >({
    queryKey: getV1BatchesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.batches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Batches<
  TData = Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.batches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Batches<
  TData = Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.batches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1BatchesMutationKey() {
  return ['v1', '/v1/batches', 'POST'] as const
}

export function getPostV1BatchesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batches.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.batches.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.batches.post>[0]
      options?: Parameters<typeof client.v1.batches.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BatchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.batches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Batches<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batches.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.batches.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.batches.post>[0]
          options?: Parameters<typeof client.v1.batches.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BatchesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BatchesExternalBatchIdExternalBatchIdQueryKey(
  params: Parameters<typeof client.v1.batches.external_batch_id>[0],
) {
  return ['v1', '/v1/batches/external_batch_id/{external_batch_id}', params] as const
}

export function getV1BatchesExternalBatchIdExternalBatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches.external_batch_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches.external_batch_id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches.external_batch_id>[0],
  options?: Parameters<ReturnType<typeof client.v1.batches.external_batch_id>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches.external_batch_id>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BatchesExternalBatchIdExternalBatchIdQueryKey>
  >({
    queryKey: getV1BatchesExternalBatchIdExternalBatchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.batches
        .external_batch_id(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BatchesExternalBatchIdExternalBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches.external_batch_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches.external_batch_id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches.external_batch_id>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches.external_batch_id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchesExternalBatchIdExternalBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batches.external_batch_id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BatchesExternalBatchIdExternalBatchIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BatchesExternalBatchIdExternalBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches.external_batch_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches.external_batch_id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches.external_batch_id>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches.external_batch_id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchesExternalBatchIdExternalBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batches.external_batch_id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BatchesExternalBatchIdExternalBatchIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BatchesBatchIdQueryKey(params: Parameters<typeof client.v1.batches>[0]) {
  return ['v1', '/v1/batches/{batch_id}', params] as const
}

export function getV1BatchesBatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: Parameters<ReturnType<typeof client.v1.batches>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BatchesBatchIdQueryKey>
  >({
    queryKey: getV1BatchesBatchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .batches(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BatchesBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchesBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BatchesBatchIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BatchesBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchesBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BatchesBatchIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1BatchesBatchIdMutationKey() {
  return ['v1', '/v1/batches/{batch_id}', 'PUT'] as const
}

export function getPutV1BatchesBatchIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.batches>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.batches>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.batches>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.batches>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BatchesBatchIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.batches(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1BatchesBatchId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.batches>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.batches>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.batches>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1BatchesBatchIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1BatchesBatchIdMutationKey() {
  return ['v1', '/v1/batches/{batch_id}', 'DELETE'] as const
}

export function getDeleteV1BatchesBatchIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.batches>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.batches>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.batches>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BatchesBatchIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.batches(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BatchesBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.batches>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.batches>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1BatchesBatchIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1BatchesBatchIdAddMutationKey() {
  return ['v1', '/v1/batches/{batch_id}/add', 'POST'] as const
}

export function getPostV1BatchesBatchIdAddMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['add']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.batches>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['add']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.batches>['add']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.batches>['add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BatchesBatchIdAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.batches(params).add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BatchesBatchIdAdd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['add']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['add']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.batches>['add']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.batches>['add']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BatchesBatchIdAddMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BatchesBatchIdErrorsQueryKey(
  params: Parameters<typeof client.v1.batches>[0],
  options?: Parameters<ReturnType<typeof client.v1.batches>['errors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/batches/{batch_id}/errors', params, keyArgs] as const
}

export function getV1BatchesBatchIdErrorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['errors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: Parameters<ReturnType<typeof client.v1.batches>['errors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['errors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BatchesBatchIdErrorsQueryKey>
  >({
    queryKey: getV1BatchesBatchIdErrorsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .batches(params)
        .errors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BatchesBatchIdErrors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['errors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['errors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchesBatchIdErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batches>['errors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BatchesBatchIdErrorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BatchesBatchIdErrors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['errors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['errors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchesBatchIdErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batches>['errors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BatchesBatchIdErrorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1BatchesBatchIdProcessLabelsMutationKey() {
  return ['v1', '/v1/batches/{batch_id}/process/labels', 'POST'] as const
}

export function getPostV1BatchesBatchIdProcessLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['process']['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.batches>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['process']['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.batches>['process']['labels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.batches>['process']['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BatchesBatchIdProcessLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.batches(params).process.labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BatchesBatchIdProcessLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['process']['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['process']['labels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.batches>['process']['labels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.batches>['process']['labels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BatchesBatchIdProcessLabelsMutationOptions<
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

export function getPostV1BatchesBatchIdRemoveMutationKey() {
  return ['v1', '/v1/batches/{batch_id}/remove', 'POST'] as const
}

export function getPostV1BatchesBatchIdRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.batches>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.batches>['remove']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.batches>['remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BatchesBatchIdRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.batches(params).remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BatchesBatchIdRemove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['remove']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.batches>['remove']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.batches>['remove']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BatchesBatchIdRemoveMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CarriersQueryKey() {
  return ['v1', '/v1/carriers'] as const
}

export function getV1CarriersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.carriers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.carriers.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.carriers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.carriers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CarriersQueryKey>
  >({
    queryKey: getV1CarriersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.carriers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Carriers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.carriers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.carriers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.carriers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CarriersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.carriers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CarriersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Carriers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.carriers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.carriers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.carriers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CarriersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.carriers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CarriersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1CarriersCarrierIdQueryKey(params: Parameters<typeof client.v1.carriers>[0]) {
  return ['v1', '/v1/carriers/{carrier_id}', params] as const
}

export function getV1CarriersCarrierIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: Parameters<ReturnType<typeof client.v1.carriers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CarriersCarrierIdQueryKey>
  >({
    queryKey: getV1CarriersCarrierIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .carriers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CarriersCarrierId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CarriersCarrierIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.carriers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CarriersCarrierIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CarriersCarrierId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CarriersCarrierIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.carriers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CarriersCarrierIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1CarriersCarrierIdAddFundsMutationKey() {
  return ['v1', '/v1/carriers/{carrier_id}/add_funds', 'PUT'] as const
}

export function getPutV1CarriersCarrierIdAddFundsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['add_funds']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.carriers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['add_funds']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.carriers>['add_funds']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.carriers>['add_funds']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CarriersCarrierIdAddFundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.carriers(params).add_funds.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1CarriersCarrierIdAddFunds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['add_funds']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['add_funds']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.carriers>['add_funds']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.carriers>['add_funds']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1CarriersCarrierIdAddFundsMutationOptions<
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

export function getV1CarriersCarrierIdOptionsQueryKey(
  params: Parameters<typeof client.v1.carriers>[0],
) {
  return ['v1', '/v1/carriers/{carrier_id}/options', params] as const
}

export function getV1CarriersCarrierIdOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['options']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: Parameters<ReturnType<typeof client.v1.carriers>['options']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['options']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CarriersCarrierIdOptionsQueryKey>
  >({
    queryKey: getV1CarriersCarrierIdOptionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .carriers(params)
        .options.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CarriersCarrierIdOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['options']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['options']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CarriersCarrierIdOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.carriers>['options']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CarriersCarrierIdOptionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CarriersCarrierIdOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['options']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['options']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CarriersCarrierIdOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.carriers>['options']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CarriersCarrierIdOptionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1CarriersCarrierIdPackagesQueryKey(
  params: Parameters<typeof client.v1.carriers>[0],
) {
  return ['v1', '/v1/carriers/{carrier_id}/packages', params] as const
}

export function getV1CarriersCarrierIdPackagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['packages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['packages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: Parameters<ReturnType<typeof client.v1.carriers>['packages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['packages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CarriersCarrierIdPackagesQueryKey>
  >({
    queryKey: getV1CarriersCarrierIdPackagesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .carriers(params)
        .packages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CarriersCarrierIdPackages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['packages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['packages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['packages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CarriersCarrierIdPackagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.carriers>['packages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CarriersCarrierIdPackagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CarriersCarrierIdPackages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['packages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['packages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['packages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CarriersCarrierIdPackagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.carriers>['packages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CarriersCarrierIdPackagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1CarriersCarrierIdServicesQueryKey(
  params: Parameters<typeof client.v1.carriers>[0],
) {
  return ['v1', '/v1/carriers/{carrier_id}/services', params] as const
}

export function getV1CarriersCarrierIdServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: Parameters<ReturnType<typeof client.v1.carriers>['services']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['services']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CarriersCarrierIdServicesQueryKey>
  >({
    queryKey: getV1CarriersCarrierIdServicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .carriers(params)
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CarriersCarrierIdServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['services']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CarriersCarrierIdServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.carriers>['services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CarriersCarrierIdServicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CarriersCarrierIdServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['services']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CarriersCarrierIdServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.carriers>['services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CarriersCarrierIdServicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ConnectionsCarriersCarrierNameMutationKey() {
  return ['v1', '/v1/connections/carriers/{carrier_name}', 'POST'] as const
}

export function getPostV1ConnectionsCarriersCarrierNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connections.carriers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.connections.carriers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.connections.carriers>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.connections.carriers>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.connections.carriers>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectionsCarriersCarrierNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connections.carriers(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ConnectionsCarriersCarrierName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connections.carriers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connections.carriers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.connections.carriers>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.connections.carriers>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.connections.carriers>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ConnectionsCarriersCarrierNameMutationOptions<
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

export function getDeleteV1ConnectionsCarriersCarrierNameCarrierIdMutationKey() {
  return ['v1', '/v1/connections/carriers/{carrier_name}/{carrier_id}', 'DELETE'] as const
}

export function getDeleteV1ConnectionsCarriersCarrierNameCarrierIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connections.carriers>[0],
  params2: Parameters<ReturnType<typeof client.v1.connections.carriers>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.connections.carriers>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ConnectionsCarriersCarrierNameCarrierIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connections
        .carriers(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ConnectionsCarriersCarrierNameCarrierId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connections.carriers>[0],
  params2: Parameters<ReturnType<typeof client.v1.connections.carriers>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.connections.carriers>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.connections.carriers>>['delete']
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
  const mutationDefaults = getDeleteV1ConnectionsCarriersCarrierNameCarrierIdMutationOptions<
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

export function getV1ConnectionsCarriersCarrierNameCarrierIdSettingsQueryKey(
  params: Parameters<typeof client.v1.connections.carriers>[0],
  params2: Parameters<ReturnType<typeof client.v1.connections.carriers>>[0],
) {
  return [
    'v1',
    '/v1/connections/carriers/{carrier_name}/{carrier_id}/settings',
    params,
    params2,
  ] as const
}

export function getV1ConnectionsCarriersCarrierNameCarrierIdSettingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connections.carriers>[0],
  params2: Parameters<ReturnType<typeof client.v1.connections.carriers>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConnectionsCarriersCarrierNameCarrierIdSettingsQueryKey>
  >({
    queryKey: getV1ConnectionsCarriersCarrierNameCarrierIdSettingsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.connections
        .carriers(params)(params2)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConnectionsCarriersCarrierNameCarrierIdSettings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connections.carriers>[0],
  params2: Parameters<ReturnType<typeof client.v1.connections.carriers>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectionsCarriersCarrierNameCarrierIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConnectionsCarriersCarrierNameCarrierIdSettingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConnectionsCarriersCarrierNameCarrierIdSettings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connections.carriers>[0],
  params2: Parameters<ReturnType<typeof client.v1.connections.carriers>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectionsCarriersCarrierNameCarrierIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConnectionsCarriersCarrierNameCarrierIdSettingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1ConnectionsCarriersCarrierNameCarrierIdSettingsMutationKey() {
  return ['v1', '/v1/connections/carriers/{carrier_name}/{carrier_id}/settings', 'PUT'] as const
}

export function getPutV1ConnectionsCarriersCarrierNameCarrierIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connections.carriers>[0],
  params2: Parameters<ReturnType<typeof client.v1.connections.carriers>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ConnectionsCarriersCarrierNameCarrierIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connections
        .carriers(params)(params2)
        .settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ConnectionsCarriersCarrierNameCarrierIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connections.carriers>[0],
  params2: Parameters<ReturnType<typeof client.v1.connections.carriers>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['put']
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
  const mutationDefaults = getPutV1ConnectionsCarriersCarrierNameCarrierIdSettingsMutationOptions<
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

export function getPostV1ConnectionsInsuranceShipsuranceMutationKey() {
  return ['v1', '/v1/connections/insurance/shipsurance', 'POST'] as const
}

export function getPostV1ConnectionsInsuranceShipsuranceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.insurance.shipsurance.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.insurance.shipsurance.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.connections.insurance.shipsurance.post>[0]
      options?: Parameters<typeof client.v1.connections.insurance.shipsurance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectionsInsuranceShipsuranceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connections.insurance.shipsurance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ConnectionsInsuranceShipsurance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.insurance.shipsurance.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.connections.insurance.shipsurance.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.connections.insurance.shipsurance.post>[0]
          options?: Parameters<typeof client.v1.connections.insurance.shipsurance.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ConnectionsInsuranceShipsuranceMutationOptions<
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

export function getDeleteV1ConnectionsInsuranceShipsuranceMutationKey() {
  return ['v1', '/v1/connections/insurance/shipsurance', 'DELETE'] as const
}

export function getDeleteV1ConnectionsInsuranceShipsuranceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.insurance.shipsurance.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.insurance.shipsurance.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.connections.insurance.shipsurance.delete>[0]
      options?: Parameters<typeof client.v1.connections.insurance.shipsurance.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ConnectionsInsuranceShipsuranceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connections.insurance.shipsurance.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ConnectionsInsuranceShipsurance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.insurance.shipsurance.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.connections.insurance.shipsurance.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v1.connections.insurance.shipsurance.delete>[0]
          options?: Parameters<typeof client.v1.connections.insurance.shipsurance.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ConnectionsInsuranceShipsuranceMutationOptions<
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

export function getV1DownloadsDirSubdirFilenameQueryKey(
  params: Parameters<typeof client.v1.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v1.downloads>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.downloads>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/downloads/{dir}/{subdir}/{filename}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV1DownloadsDirSubdirFilenameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v1.downloads>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.downloads>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DownloadsDirSubdirFilenameQueryKey>
  >({
    queryKey: getV1DownloadsDirSubdirFilenameQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .downloads(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DownloadsDirSubdirFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v1.downloads>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.downloads>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DownloadsDirSubdirFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DownloadsDirSubdirFilenameQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DownloadsDirSubdirFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v1.downloads>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.downloads>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DownloadsDirSubdirFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DownloadsDirSubdirFilenameQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1EnvironmentWebhooksQueryKey() {
  return ['v1', '/v1/environment/webhooks'] as const
}

export function getV1EnvironmentWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.environment.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.environment.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.environment.webhooks.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.environment.webhooks.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EnvironmentWebhooksQueryKey>
  >({
    queryKey: getV1EnvironmentWebhooksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.environment.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1EnvironmentWebhooks<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.environment.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.environment.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.environment.webhooks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EnvironmentWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.environment.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1EnvironmentWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1EnvironmentWebhooks<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.environment.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.environment.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.environment.webhooks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EnvironmentWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.environment.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1EnvironmentWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1EnvironmentWebhooksMutationKey() {
  return ['v1', '/v1/environment/webhooks', 'POST'] as const
}

export function getPostV1EnvironmentWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.environment.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.environment.webhooks.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.environment.webhooks.post>[0]
      options?: Parameters<typeof client.v1.environment.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EnvironmentWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.environment.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EnvironmentWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.environment.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.environment.webhooks.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.environment.webhooks.post>[0]
          options?: Parameters<typeof client.v1.environment.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1EnvironmentWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1EnvironmentWebhooksWebhookIdQueryKey(
  params: Parameters<typeof client.v1.environment.webhooks>[0],
) {
  return ['v1', '/v1/environment/webhooks/{webhook_id}', params] as const
}

export function getV1EnvironmentWebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environment.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EnvironmentWebhooksWebhookIdQueryKey>
  >({
    queryKey: getV1EnvironmentWebhooksWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.environment
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1EnvironmentWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environment.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EnvironmentWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1EnvironmentWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1EnvironmentWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environment.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EnvironmentWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1EnvironmentWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1EnvironmentWebhooksWebhookIdMutationKey() {
  return ['v1', '/v1/environment/webhooks/{webhook_id}', 'PUT'] as const
}

export function getPutV1EnvironmentWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.environment.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.environment.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EnvironmentWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.environment.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EnvironmentWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.environment.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.environment.webhooks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1EnvironmentWebhooksWebhookIdMutationOptions<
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

export function getDeleteV1EnvironmentWebhooksWebhookIdMutationKey() {
  return ['v1', '/v1/environment/webhooks/{webhook_id}', 'DELETE'] as const
}

export function getDeleteV1EnvironmentWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.environment.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1EnvironmentWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.environment.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1EnvironmentWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.environment.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1EnvironmentWebhooksWebhookIdMutationOptions<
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

export function getPatchV1InsuranceShipsuranceAddFundsMutationKey() {
  return ['v1', '/v1/insurance/shipsurance/add_funds', 'PATCH'] as const
}

export function getPatchV1InsuranceShipsuranceAddFundsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.insurance.shipsurance.add_funds.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.insurance.shipsurance.add_funds.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.insurance.shipsurance.add_funds.patch>[0]
      options?: Parameters<typeof client.v1.insurance.shipsurance.add_funds.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1InsuranceShipsuranceAddFundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.insurance.shipsurance.add_funds.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1InsuranceShipsuranceAddFunds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.insurance.shipsurance.add_funds.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.insurance.shipsurance.add_funds.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.insurance.shipsurance.add_funds.patch>[0]
          options?: Parameters<typeof client.v1.insurance.shipsurance.add_funds.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1InsuranceShipsuranceAddFundsMutationOptions<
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

export function getV1InsuranceShipsuranceBalanceQueryKey() {
  return ['v1', '/v1/insurance/shipsurance/balance'] as const
}

export function getV1InsuranceShipsuranceBalanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.insurance.shipsurance.balance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.insurance.shipsurance.balance.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.insurance.shipsurance.balance.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.insurance.shipsurance.balance.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1InsuranceShipsuranceBalanceQueryKey>
  >({
    queryKey: getV1InsuranceShipsuranceBalanceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.insurance.shipsurance.balance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1InsuranceShipsuranceBalance<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.insurance.shipsurance.balance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.insurance.shipsurance.balance.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.insurance.shipsurance.balance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InsuranceShipsuranceBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.insurance.shipsurance.balance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1InsuranceShipsuranceBalanceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1InsuranceShipsuranceBalance<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.insurance.shipsurance.balance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.insurance.shipsurance.balance.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.insurance.shipsurance.balance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InsuranceShipsuranceBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.insurance.shipsurance.balance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1InsuranceShipsuranceBalanceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1LabelsQueryKey(options?: Parameters<typeof client.v1.labels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/labels', keyArgs] as const
}

export function getV1LabelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.labels.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.labels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.labels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1LabelsQueryKey>
  >({
    queryKey: getV1LabelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Labels<
  TData = Extract<Awaited<ReturnType<typeof client.v1.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.labels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1LabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1LabelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Labels<
  TData = Extract<Awaited<ReturnType<typeof client.v1.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.labels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1LabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1LabelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1LabelsMutationKey() {
  return ['v1', '/v1/labels', 'POST'] as const
}

export function getPostV1LabelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.labels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.labels.post>[0]
      options?: Parameters<typeof client.v1.labels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1LabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Labels<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.labels.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.labels.post>[0]
          options?: Parameters<typeof client.v1.labels.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1LabelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1LabelsExternalShipmentIdExternalShipmentIdQueryKey(
  params: Parameters<typeof client.v1.labels.external_shipment_id>[0],
  options?: Parameters<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/labels/external_shipment_id/{external_shipment_id}', params, keyArgs] as const
}

export function getV1LabelsExternalShipmentIdExternalShipmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.labels.external_shipment_id>[0],
  options?: Parameters<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LabelsExternalShipmentIdExternalShipmentIdQueryKey>
  >({
    queryKey: getV1LabelsExternalShipmentIdExternalShipmentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.labels
        .external_shipment_id(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LabelsExternalShipmentIdExternalShipmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.labels.external_shipment_id>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LabelsExternalShipmentIdExternalShipmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LabelsExternalShipmentIdExternalShipmentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LabelsExternalShipmentIdExternalShipmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.labels.external_shipment_id>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LabelsExternalShipmentIdExternalShipmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LabelsExternalShipmentIdExternalShipmentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1LabelsRatesRateIdMutationKey() {
  return ['v1', '/v1/labels/rates/{rate_id}', 'POST'] as const
}

export function getPostV1LabelsRatesRateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels.rates>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.labels.rates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.labels.rates>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.labels.rates>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.labels.rates>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1LabelsRatesRateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.labels.rates(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1LabelsRatesRateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels.rates>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.labels.rates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.labels.rates>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.labels.rates>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.labels.rates>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1LabelsRatesRateIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1LabelsShipmentShipmentIdMutationKey() {
  return ['v1', '/v1/labels/shipment/{shipment_id}', 'POST'] as const
}

export function getPostV1LabelsShipmentShipmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels.shipment>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.labels.shipment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.labels.shipment>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.labels.shipment>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.labels.shipment>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1LabelsShipmentShipmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.labels.shipment(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1LabelsShipmentShipmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels.shipment>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.labels.shipment>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.labels.shipment>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.labels.shipment>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.labels.shipment>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1LabelsShipmentShipmentIdMutationOptions<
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

export function getV1LabelsLabelIdQueryKey(
  params: Parameters<typeof client.v1.labels>[0],
  options?: Parameters<ReturnType<typeof client.v1.labels>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/labels/{label_id}', params, keyArgs] as const
}

export function getV1LabelsLabelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.labels>[0],
  options?: Parameters<ReturnType<typeof client.v1.labels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.labels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LabelsLabelIdQueryKey>
  >({
    queryKey: getV1LabelsLabelIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .labels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LabelsLabelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.labels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.labels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LabelsLabelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.labels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1LabelsLabelIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1LabelsLabelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.labels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.labels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LabelsLabelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.labels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1LabelsLabelIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1LabelsLabelIdReturnMutationKey() {
  return ['v1', '/v1/labels/{label_id}/return', 'POST'] as const
}

export function getPostV1LabelsLabelIdReturnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels>['return']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.labels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.labels>['return']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.labels>['return']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.labels>['return']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1LabelsLabelIdReturnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.labels(params).return.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1LabelsLabelIdReturn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels>['return']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.labels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.labels>['return']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.labels>['return']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.labels>['return']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1LabelsLabelIdReturnMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1LabelsLabelIdTrackQueryKey(params: Parameters<typeof client.v1.labels>[0]) {
  return ['v1', '/v1/labels/{label_id}/track', params] as const
}

export function getV1LabelsLabelIdTrackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels>['track']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels>['track']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.labels>[0],
  options?: Parameters<ReturnType<typeof client.v1.labels>['track']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.labels>['track']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LabelsLabelIdTrackQueryKey>
  >({
    queryKey: getV1LabelsLabelIdTrackQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .labels(params)
        .track.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LabelsLabelIdTrack<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels>['track']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels>['track']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.labels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.labels>['track']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LabelsLabelIdTrackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.labels>['track']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LabelsLabelIdTrackQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LabelsLabelIdTrack<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels>['track']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels>['track']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.labels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.labels>['track']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LabelsLabelIdTrackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.labels>['track']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LabelsLabelIdTrackQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1LabelsLabelIdVoidMutationKey() {
  return ['v1', '/v1/labels/{label_id}/void', 'PUT'] as const
}

export function getPutV1LabelsLabelIdVoidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels>['void']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.labels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.labels>['void']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.labels>['void']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.labels>['void']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1LabelsLabelIdVoidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.labels(params).void.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1LabelsLabelIdVoid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels>['void']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.labels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.labels>['void']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.labels>['void']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.labels>['void']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1LabelsLabelIdVoidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ManifestsQueryKey(options?: Parameters<typeof client.v1.manifests.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/manifests', keyArgs] as const
}

export function getV1ManifestsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.manifests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.manifests.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.manifests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.manifests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ManifestsQueryKey>
  >({
    queryKey: getV1ManifestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.manifests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Manifests<
  TData = Extract<Awaited<ReturnType<typeof client.v1.manifests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.manifests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.manifests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ManifestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.manifests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ManifestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Manifests<
  TData = Extract<Awaited<ReturnType<typeof client.v1.manifests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.manifests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.manifests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ManifestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.manifests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ManifestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ManifestsMutationKey() {
  return ['v1', '/v1/manifests', 'POST'] as const
}

export function getPostV1ManifestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.manifests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.manifests.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.manifests.post>[0]
      options?: Parameters<typeof client.v1.manifests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ManifestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.manifests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Manifests<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.manifests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.manifests.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.manifests.post>[0]
          options?: Parameters<typeof client.v1.manifests.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ManifestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ManifestsRequestsManifestRequestIdQueryKey(
  params: Parameters<typeof client.v1.manifests.requests>[0],
) {
  return ['v1', '/v1/manifests/requests/{manifest_request_id}', params] as const
}

export function getV1ManifestsRequestsManifestRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.manifests.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.manifests.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.manifests.requests>[0],
  options?: Parameters<ReturnType<typeof client.v1.manifests.requests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.manifests.requests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ManifestsRequestsManifestRequestIdQueryKey>
  >({
    queryKey: getV1ManifestsRequestsManifestRequestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.manifests
        .requests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ManifestsRequestsManifestRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.manifests.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.manifests.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.manifests.requests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.manifests.requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ManifestsRequestsManifestRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.manifests.requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ManifestsRequestsManifestRequestIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ManifestsRequestsManifestRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.manifests.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.manifests.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.manifests.requests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.manifests.requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ManifestsRequestsManifestRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.manifests.requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ManifestsRequestsManifestRequestIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ManifestsManifestIdQueryKey(
  params: Parameters<typeof client.v1.manifests>[0],
) {
  return ['v1', '/v1/manifests/{manifest_id}', params] as const
}

export function getV1ManifestsManifestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.manifests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.manifests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.manifests>[0],
  options?: Parameters<ReturnType<typeof client.v1.manifests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.manifests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ManifestsManifestIdQueryKey>
  >({
    queryKey: getV1ManifestsManifestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .manifests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ManifestsManifestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.manifests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.manifests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.manifests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.manifests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ManifestsManifestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.manifests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ManifestsManifestIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ManifestsManifestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.manifests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.manifests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.manifests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.manifests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ManifestsManifestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.manifests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ManifestsManifestIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PackagesQueryKey() {
  return ['v1', '/v1/packages'] as const
}

export function getV1PackagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.packages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.packages.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.packages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.packages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PackagesQueryKey>
  >({
    queryKey: getV1PackagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.packages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Packages<
  TData = Extract<Awaited<ReturnType<typeof client.v1.packages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.packages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.packages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PackagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.packages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PackagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Packages<
  TData = Extract<Awaited<ReturnType<typeof client.v1.packages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.packages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.packages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PackagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.packages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PackagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PackagesMutationKey() {
  return ['v1', '/v1/packages', 'POST'] as const
}

export function getPostV1PackagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.packages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.packages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.packages.post>[0]
      options?: Parameters<typeof client.v1.packages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PackagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.packages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Packages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.packages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.packages.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.packages.post>[0]
          options?: Parameters<typeof client.v1.packages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PackagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PackagesPackageIdQueryKey(params: Parameters<typeof client.v1.packages>[0]) {
  return ['v1', '/v1/packages/{package_id}', params] as const
}

export function getV1PackagesPackageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.packages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.packages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.packages>[0],
  options?: Parameters<ReturnType<typeof client.v1.packages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.packages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PackagesPackageIdQueryKey>
  >({
    queryKey: getV1PackagesPackageIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .packages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PackagesPackageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.packages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.packages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.packages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.packages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PackagesPackageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.packages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PackagesPackageIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PackagesPackageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.packages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.packages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.packages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.packages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PackagesPackageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.packages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PackagesPackageIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1PackagesPackageIdMutationKey() {
  return ['v1', '/v1/packages/{package_id}', 'PUT'] as const
}

export function getPutV1PackagesPackageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.packages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.packages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.packages>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.packages>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.packages>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PackagesPackageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.packages(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PackagesPackageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.packages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.packages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.packages>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.packages>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.packages>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PackagesPackageIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1PackagesPackageIdMutationKey() {
  return ['v1', '/v1/packages/{package_id}', 'DELETE'] as const
}

export function getDeleteV1PackagesPackageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.packages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.packages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.packages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.packages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.packages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PackagesPackageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.packages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PackagesPackageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.packages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.packages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.packages>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.packages>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.packages>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PackagesPackageIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PickupsQueryKey(options?: Parameters<typeof client.v1.pickups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/pickups', keyArgs] as const
}

export function getV1PickupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.pickups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.pickups.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.pickups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.pickups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PickupsQueryKey>
  >({
    queryKey: getV1PickupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.pickups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Pickups<
  TData = Extract<Awaited<ReturnType<typeof client.v1.pickups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.pickups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.pickups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PickupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.pickups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PickupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Pickups<
  TData = Extract<Awaited<ReturnType<typeof client.v1.pickups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.pickups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.pickups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PickupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.pickups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PickupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PickupsMutationKey() {
  return ['v1', '/v1/pickups', 'POST'] as const
}

export function getPostV1PickupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.pickups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.pickups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.pickups.post>[0]
      options?: Parameters<typeof client.v1.pickups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PickupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.pickups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Pickups<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.pickups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.pickups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.pickups.post>[0]
          options?: Parameters<typeof client.v1.pickups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PickupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PickupsPickupIdQueryKey(params: Parameters<typeof client.v1.pickups>[0]) {
  return ['v1', '/v1/pickups/{pickup_id}', params] as const
}

export function getV1PickupsPickupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.pickups>[0],
  options?: Parameters<ReturnType<typeof client.v1.pickups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PickupsPickupIdQueryKey>
  >({
    queryKey: getV1PickupsPickupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .pickups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PickupsPickupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.pickups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PickupsPickupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.pickups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PickupsPickupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PickupsPickupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.pickups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PickupsPickupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.pickups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PickupsPickupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1PickupsPickupIdMutationKey() {
  return ['v1', '/v1/pickups/{pickup_id}', 'DELETE'] as const
}

export function getDeleteV1PickupsPickupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.pickups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.pickups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.pickups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PickupsPickupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.pickups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PickupsPickupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.pickups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.pickups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.pickups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PickupsPickupIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RatesMutationKey() {
  return ['v1', '/v1/rates', 'POST'] as const
}

export function getPostV1RatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.rates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.rates.post>[0]
      options?: Parameters<typeof client.v1.rates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.rates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Rates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.rates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.rates.post>[0]
          options?: Parameters<typeof client.v1.rates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RatesBulkMutationKey() {
  return ['v1', '/v1/rates/bulk', 'POST'] as const
}

export function getPostV1RatesBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rates.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.rates.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.rates.bulk.post>[0]
      options?: Parameters<typeof client.v1.rates.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RatesBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.rates.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RatesBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rates.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.rates.bulk.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.rates.bulk.post>[0]
          options?: Parameters<typeof client.v1.rates.bulk.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RatesBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RatesEstimateMutationKey() {
  return ['v1', '/v1/rates/estimate', 'POST'] as const
}

export function getPostV1RatesEstimateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rates.estimate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.rates.estimate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.rates.estimate.post>[0]
      options?: Parameters<typeof client.v1.rates.estimate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RatesEstimateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.rates.estimate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RatesEstimate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rates.estimate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.rates.estimate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.rates.estimate.post>[0]
          options?: Parameters<typeof client.v1.rates.estimate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RatesEstimateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1RatesRateIdQueryKey(params: Parameters<typeof client.v1.rates>[0]) {
  return ['v1', '/v1/rates/{rate_id}', params] as const
}

export function getV1RatesRateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.rates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.rates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.rates>[0],
  options?: Parameters<ReturnType<typeof client.v1.rates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.rates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RatesRateIdQueryKey>
  >({
    queryKey: getV1RatesRateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .rates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1RatesRateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.rates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.rates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.rates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.rates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RatesRateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.rates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1RatesRateIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1RatesRateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.rates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.rates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.rates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.rates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RatesRateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.rates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1RatesRateIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ServicePointsListMutationKey() {
  return ['v1', '/v1/service_points/list', 'POST'] as const
}

export function getPostV1ServicePointsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.service_points.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.service_points.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.service_points.list.post>[0]
      options?: Parameters<typeof client.v1.service_points.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ServicePointsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.service_points.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ServicePointsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.service_points.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.service_points.list.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.service_points.list.post>[0]
          options?: Parameters<typeof client.v1.service_points.list.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ServicePointsListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ServicePointsCarrierCodeCountryCodeServicePointIdQueryKey(
  params: Parameters<typeof client.v1.service_points>[0],
  params2: Parameters<ReturnType<typeof client.v1.service_points>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.service_points>>>[0],
) {
  return [
    'v1',
    '/v1/service_points/{carrier_code}/{country_code}/{service_point_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1ServicePointsCarrierCodeCountryCodeServicePointIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.service_points>[0],
  params2: Parameters<ReturnType<typeof client.v1.service_points>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.service_points>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ServicePointsCarrierCodeCountryCodeServicePointIdQueryKey>
  >({
    queryKey: getV1ServicePointsCarrierCodeCountryCodeServicePointIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .service_points(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ServicePointsCarrierCodeCountryCodeServicePointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.service_points>[0],
  params2: Parameters<ReturnType<typeof client.v1.service_points>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.service_points>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServicePointsCarrierCodeCountryCodeServicePointIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ServicePointsCarrierCodeCountryCodeServicePointIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ServicePointsCarrierCodeCountryCodeServicePointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.service_points>[0],
  params2: Parameters<ReturnType<typeof client.v1.service_points>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.service_points>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServicePointsCarrierCodeCountryCodeServicePointIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ServicePointsCarrierCodeCountryCodeServicePointIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ShipmentsQueryKey(options?: Parameters<typeof client.v1.shipments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/shipments', keyArgs] as const
}

export function getV1ShipmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.shipments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipments.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.shipments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.shipments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ShipmentsQueryKey>
  >({
    queryKey: getV1ShipmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.shipments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Shipments<
  TData = Extract<Awaited<ReturnType<typeof client.v1.shipments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.shipments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ShipmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.shipments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ShipmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Shipments<
  TData = Extract<Awaited<ReturnType<typeof client.v1.shipments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.shipments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ShipmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.shipments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ShipmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ShipmentsMutationKey() {
  return ['v1', '/v1/shipments', 'POST'] as const
}

export function getPostV1ShipmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.shipments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.shipments.post>[0]
      options?: Parameters<typeof client.v1.shipments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ShipmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.shipments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Shipments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.shipments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.shipments.post>[0]
          options?: Parameters<typeof client.v1.shipments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ShipmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ShipmentsExternalShipmentIdExternalShipmentIdQueryKey(
  params: Parameters<typeof client.v1.shipments.external_shipment_id>[0],
) {
  return ['v1', '/v1/shipments/external_shipment_id/{external_shipment_id}', params] as const
}

export function getV1ShipmentsExternalShipmentIdExternalShipmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments.external_shipment_id>[0],
  options?: Parameters<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ShipmentsExternalShipmentIdExternalShipmentIdQueryKey>
  >({
    queryKey: getV1ShipmentsExternalShipmentIdExternalShipmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.shipments
        .external_shipment_id(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ShipmentsExternalShipmentIdExternalShipmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments.external_shipment_id>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ShipmentsExternalShipmentIdExternalShipmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ShipmentsExternalShipmentIdExternalShipmentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ShipmentsExternalShipmentIdExternalShipmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments.external_shipment_id>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ShipmentsExternalShipmentIdExternalShipmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ShipmentsExternalShipmentIdExternalShipmentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1ShipmentsRecognizeMutationKey() {
  return ['v1', '/v1/shipments/recognize', 'PUT'] as const
}

export function getPutV1ShipmentsRecognizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipments.recognize.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.shipments.recognize.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.shipments.recognize.put>[0]
      options?: Parameters<typeof client.v1.shipments.recognize.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ShipmentsRecognizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.shipments.recognize.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ShipmentsRecognize<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipments.recognize.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.shipments.recognize.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.shipments.recognize.put>[0]
          options?: Parameters<typeof client.v1.shipments.recognize.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ShipmentsRecognizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ShipmentsShipmentIdQueryKey(
  params: Parameters<typeof client.v1.shipments>[0],
) {
  return ['v1', '/v1/shipments/{shipment_id}', params] as const
}

export function getV1ShipmentsShipmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  options?: Parameters<ReturnType<typeof client.v1.shipments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ShipmentsShipmentIdQueryKey>
  >({
    queryKey: getV1ShipmentsShipmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .shipments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ShipmentsShipmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ShipmentsShipmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.shipments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ShipmentsShipmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ShipmentsShipmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ShipmentsShipmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.shipments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ShipmentsShipmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1ShipmentsShipmentIdMutationKey() {
  return ['v1', '/v1/shipments/{shipment_id}', 'PUT'] as const
}

export function getPutV1ShipmentsShipmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.shipments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.shipments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.shipments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ShipmentsShipmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.shipments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ShipmentsShipmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.shipments>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.shipments>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ShipmentsShipmentIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1ShipmentsShipmentIdCancelMutationKey() {
  return ['v1', '/v1/shipments/{shipment_id}/cancel', 'PUT'] as const
}

export function getPutV1ShipmentsShipmentIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.shipments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.shipments>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.shipments>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ShipmentsShipmentIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.shipments(params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ShipmentsShipmentIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['cancel']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.shipments>['cancel']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.shipments>['cancel']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ShipmentsShipmentIdCancelMutationOptions<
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

export function getV1ShipmentsShipmentIdRatesQueryKey(
  params: Parameters<typeof client.v1.shipments>[0],
  options?: Parameters<ReturnType<typeof client.v1.shipments>['rates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/shipments/{shipment_id}/rates', params, keyArgs] as const
}

export function getV1ShipmentsShipmentIdRatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['rates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['rates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  options?: Parameters<ReturnType<typeof client.v1.shipments>['rates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['rates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ShipmentsShipmentIdRatesQueryKey>
  >({
    queryKey: getV1ShipmentsShipmentIdRatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .shipments(params)
        .rates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ShipmentsShipmentIdRates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['rates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['rates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['rates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ShipmentsShipmentIdRatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.shipments>['rates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ShipmentsShipmentIdRatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ShipmentsShipmentIdRates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['rates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['rates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['rates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ShipmentsShipmentIdRatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.shipments>['rates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ShipmentsShipmentIdRatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ShipmentsShipmentIdTagsTagNameMutationKey() {
  return ['v1', '/v1/shipments/{shipment_id}/tags/{tag_name}', 'POST'] as const
}

export function getPostV1ShipmentsShipmentIdTagsTagNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  params2: Parameters<ReturnType<typeof client.v1.shipments>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ShipmentsShipmentIdTagsTagNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.shipments(params).tags(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ShipmentsShipmentIdTagsTagName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  params2: Parameters<ReturnType<typeof client.v1.shipments>['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['post']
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
  const mutationDefaults = getPostV1ShipmentsShipmentIdTagsTagNameMutationOptions<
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

export function getDeleteV1ShipmentsShipmentIdTagsTagNameMutationKey() {
  return ['v1', '/v1/shipments/{shipment_id}/tags/{tag_name}', 'DELETE'] as const
}

export function getDeleteV1ShipmentsShipmentIdTagsTagNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  params2: Parameters<ReturnType<typeof client.v1.shipments>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ShipmentsShipmentIdTagsTagNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.shipments(params).tags(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ShipmentsShipmentIdTagsTagName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  params2: Parameters<ReturnType<typeof client.v1.shipments>['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['delete']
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
  const mutationDefaults = getDeleteV1ShipmentsShipmentIdTagsTagNameMutationOptions<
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

export function getV1TagsQueryKey() {
  return ['v1', '/v1/tags'] as const
}

export function getV1TagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TagsQueryKey>
  >({
    queryKey: getV1TagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Tags<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Tags<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1TagsTagNameMutationKey() {
  return ['v1', '/v1/tags/{tag_name}', 'POST'] as const
}

export function getPostV1TagsTagNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TagsTagNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TagsTagName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TagsTagNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1TagsTagNameMutationKey() {
  return ['v1', '/v1/tags/{tag_name}', 'DELETE'] as const
}

export function getDeleteV1TagsTagNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TagsTagNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tags(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TagsTagName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1TagsTagNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1TagsTagNameNewTagNameMutationKey() {
  return ['v1', '/v1/tags/{tag_name}/{new_tag_name}', 'PUT'] as const
}

export function getPutV1TagsTagNameNewTagNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.tags>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.tags>[0],
  params2: Parameters<ReturnType<typeof client.v1.tags>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.tags>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.tags>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.tags>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1TagsTagNameNewTagNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tags(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1TagsTagNameNewTagName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.tags>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.tags>[0],
  params2: Parameters<ReturnType<typeof client.v1.tags>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.tags>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v1.tags>>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v1.tags>>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1TagsTagNameNewTagNameMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1TokensEphemeralMutationKey() {
  return ['v1', '/v1/tokens/ephemeral', 'POST'] as const
}

export function getPostV1TokensEphemeralMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.ephemeral.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.tokens.ephemeral.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.tokens.ephemeral.post>[0]
      options?: Parameters<typeof client.v1.tokens.ephemeral.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TokensEphemeralMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tokens.ephemeral.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TokensEphemeral<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.ephemeral.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.tokens.ephemeral.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v1.tokens.ephemeral.post>[0]
          options?: Parameters<typeof client.v1.tokens.ephemeral.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TokensEphemeralMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TrackingQueryKey(options?: Parameters<typeof client.v1.tracking.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tracking', keyArgs] as const
}

export function getV1TrackingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tracking.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tracking.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.tracking.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.tracking.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TrackingQueryKey>
  >({
    queryKey: getV1TrackingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.tracking.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Tracking<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tracking.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tracking.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.tracking.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TrackingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.tracking.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TrackingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Tracking<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tracking.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tracking.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.tracking.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TrackingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.tracking.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TrackingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1TrackingStartMutationKey() {
  return ['v1', '/v1/tracking/start', 'POST'] as const
}

export function getPostV1TrackingStartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tracking.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.tracking.start.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.tracking.start.post>[0]
      options?: Parameters<typeof client.v1.tracking.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TrackingStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tracking.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TrackingStart<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tracking.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.tracking.start.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.v1.tracking.start.post>[0]
          options?: Parameters<typeof client.v1.tracking.start.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TrackingStartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1TrackingStopMutationKey() {
  return ['v1', '/v1/tracking/stop', 'POST'] as const
}

export function getPostV1TrackingStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tracking.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.tracking.stop.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.tracking.stop.post>[0]
      options?: Parameters<typeof client.v1.tracking.stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TrackingStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tracking.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TrackingStop<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tracking.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.tracking.stop.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.v1.tracking.stop.post>[0]
          options?: Parameters<typeof client.v1.tracking.stop.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TrackingStopMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1WarehousesQueryKey() {
  return ['v1', '/v1/warehouses'] as const
}

export function getV1WarehousesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.warehouses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.warehouses.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.warehouses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.warehouses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1WarehousesQueryKey>
  >({
    queryKey: getV1WarehousesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.warehouses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Warehouses<
  TData = Extract<Awaited<ReturnType<typeof client.v1.warehouses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.warehouses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.warehouses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WarehousesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.warehouses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1WarehousesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Warehouses<
  TData = Extract<Awaited<ReturnType<typeof client.v1.warehouses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.warehouses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.warehouses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WarehousesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.warehouses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1WarehousesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1WarehousesMutationKey() {
  return ['v1', '/v1/warehouses', 'POST'] as const
}

export function getPostV1WarehousesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.warehouses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.warehouses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.warehouses.post>[0]
      options?: Parameters<typeof client.v1.warehouses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WarehousesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.warehouses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Warehouses<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.warehouses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.warehouses.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.warehouses.post>[0]
          options?: Parameters<typeof client.v1.warehouses.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WarehousesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1WarehousesWarehouseIdQueryKey(
  params: Parameters<typeof client.v1.warehouses>[0],
) {
  return ['v1', '/v1/warehouses/{warehouse_id}', params] as const
}

export function getV1WarehousesWarehouseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.warehouses>[0],
  options?: Parameters<ReturnType<typeof client.v1.warehouses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WarehousesWarehouseIdQueryKey>
  >({
    queryKey: getV1WarehousesWarehouseIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .warehouses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WarehousesWarehouseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.warehouses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WarehousesWarehouseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.warehouses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WarehousesWarehouseIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WarehousesWarehouseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.warehouses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WarehousesWarehouseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.warehouses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WarehousesWarehouseIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1WarehousesWarehouseIdMutationKey() {
  return ['v1', '/v1/warehouses/{warehouse_id}', 'PUT'] as const
}

export function getPutV1WarehousesWarehouseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.warehouses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.warehouses>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.warehouses>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WarehousesWarehouseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.warehouses(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WarehousesWarehouseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.warehouses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.warehouses>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.warehouses>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1WarehousesWarehouseIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1WarehousesWarehouseIdMutationKey() {
  return ['v1', '/v1/warehouses/{warehouse_id}', 'DELETE'] as const
}

export function getDeleteV1WarehousesWarehouseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.warehouses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.warehouses>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.warehouses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1WarehousesWarehouseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.warehouses(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1WarehousesWarehouseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.warehouses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.warehouses>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.warehouses>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1WarehousesWarehouseIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1WarehousesWarehouseIdSettingsMutationKey() {
  return ['v1', '/v1/warehouses/{warehouse_id}/settings', 'PUT'] as const
}

export function getPutV1WarehousesWarehouseIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.warehouses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.warehouses>['settings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.warehouses>['settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WarehousesWarehouseIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.warehouses(params).settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WarehousesWarehouseIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.warehouses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['settings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.warehouses>['settings']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.warehouses>['settings']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1WarehousesWarehouseIdSettingsMutationOptions<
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
