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

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiDataentitiesAddressDocumentsMutationKey() {
  return ['api', '/api/dataentities/Address/documents', 'POST'] as const
}

export function getPostApiDataentitiesAddressDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.dataentities.Address.documents.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.dataentities.Address.documents.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.dataentities.Address.documents.post>[0]
      options: Parameters<typeof client.api.dataentities.Address.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDataentitiesAddressDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.dataentities.Address.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDataentitiesAddressDocuments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.dataentities.Address.documents.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.dataentities.Address.documents.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.dataentities.Address.documents.post>[0]
          options: Parameters<typeof client.api.dataentities.Address.documents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiDataentitiesAddressDocumentsMutationOptions<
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

export function getDeleteApiDataentitiesAddressDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/Address/documents/{id}', 'DELETE'] as const
}

export function getDeleteApiDataentitiesAddressDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.dataentities.Address.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.dataentities.Address.documents>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.dataentities.Address.documents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDataentitiesAddressDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.dataentities.Address.documents(params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDataentitiesAddressDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities.Address.documents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.dataentities.Address.documents>['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.dataentities.Address.documents>['delete']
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
  const mutationDefaults = getDeleteApiDataentitiesAddressDocumentsIdMutationOptions<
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

export function getPatchApiDataentitiesAddressDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/Address/documents/{id}', 'PATCH'] as const
}

export function getPatchApiDataentitiesAddressDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.dataentities.Address.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.dataentities.Address.documents>['patch']>[0]
      options: Parameters<ReturnType<typeof client.api.dataentities.Address.documents>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiDataentitiesAddressDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.dataentities.Address.documents(params).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiDataentitiesAddressDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities.Address.documents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.dataentities.Address.documents>['patch']>[0]
          options: Parameters<
            ReturnType<typeof client.api.dataentities.Address.documents>['patch']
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
  const mutationDefaults = getPatchApiDataentitiesAddressDocumentsIdMutationOptions<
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

export function getPostApiDataentitiesClientDocumentsMutationKey() {
  return ['api', '/api/dataentities/Client/documents', 'POST'] as const
}

export function getPostApiDataentitiesClientDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.dataentities.Client.documents.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.dataentities.Client.documents.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.dataentities.Client.documents.post>[0]
      options: Parameters<typeof client.api.dataentities.Client.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDataentitiesClientDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.dataentities.Client.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDataentitiesClientDocuments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.dataentities.Client.documents.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.dataentities.Client.documents.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.dataentities.Client.documents.post>[0]
          options: Parameters<typeof client.api.dataentities.Client.documents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiDataentitiesClientDocumentsMutationOptions<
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

export function getDeleteApiDataentitiesClientDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/Client/documents/{id}', 'DELETE'] as const
}

export function getDeleteApiDataentitiesClientDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.dataentities.Client.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.dataentities.Client.documents>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.dataentities.Client.documents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDataentitiesClientDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.dataentities.Client.documents(params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDataentitiesClientDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities.Client.documents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.dataentities.Client.documents>['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.dataentities.Client.documents>['delete']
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
  const mutationDefaults = getDeleteApiDataentitiesClientDocumentsIdMutationOptions<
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

export function getPatchApiDataentitiesClientDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/Client/documents/{id}', 'PATCH'] as const
}

export function getPatchApiDataentitiesClientDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.dataentities.Client.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>[0]
      options: Parameters<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiDataentitiesClientDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.dataentities.Client.documents(params).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiDataentitiesClientDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities.Client.documents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>[0]
          options: Parameters<
            ReturnType<typeof client.api.dataentities.Client.documents>['patch']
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
  const mutationDefaults = getPatchApiDataentitiesClientDocumentsIdMutationOptions<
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

export function getPostApiDataentitiesDataEntityNameDocumentsMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/documents', 'POST'] as const
}

export function getPostApiDataentitiesDataEntityNameDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.dataentities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDataentitiesDataEntityNameDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.dataentities(params).documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDataentitiesDataEntityNameDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['post']>[0]
          options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiDataentitiesDataEntityNameDocumentsMutationOptions<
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

export function getPatchApiDataentitiesDataEntityNameDocumentsMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/documents', 'PATCH'] as const
}

export function getPatchApiDataentitiesDataEntityNameDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.dataentities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['patch']>[0]
      options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiDataentitiesDataEntityNameDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.dataentities(params).documents.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiDataentitiesDataEntityNameDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['patch']>[0]
          options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiDataentitiesDataEntityNameDocumentsMutationOptions<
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

export function getApiDataentitiesDataEntityNameDocumentsIdQueryKey(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
) {
  return ['api', '/api/dataentities/{dataEntityName}/documents/{id}', params, params2] as const
}

export function getApiDataentitiesDataEntityNameDocumentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDataentitiesDataEntityNameDocumentsIdQueryKey>
  >({
    queryKey: getApiDataentitiesDataEntityNameDocumentsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .documents(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDataentitiesDataEntityNameDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesDataEntityNameDocumentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiDataentitiesDataEntityNameDocumentsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDataentitiesDataEntityNameDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesDataEntityNameDocumentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiDataentitiesDataEntityNameDocumentsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiDataentitiesDataEntityNameDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/documents/{id}', 'PUT'] as const
}

export function getPutApiDataentitiesDataEntityNameDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDataentitiesDataEntityNameDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .documents(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDataentitiesDataEntityNameDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']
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
  const mutationDefaults = getPutApiDataentitiesDataEntityNameDocumentsIdMutationOptions<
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

export function getDeleteApiDataentitiesDataEntityNameDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/documents/{id}', 'DELETE'] as const
}

export function getDeleteApiDataentitiesDataEntityNameDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDataentitiesDataEntityNameDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .documents(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDataentitiesDataEntityNameDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']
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
  const mutationDefaults = getDeleteApiDataentitiesDataEntityNameDocumentsIdMutationOptions<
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

export function getPatchApiDataentitiesDataEntityNameDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/documents/{id}', 'PATCH'] as const
}

export function getPatchApiDataentitiesDataEntityNameDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiDataentitiesDataEntityNameDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .documents(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiDataentitiesDataEntityNameDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']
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
  const mutationDefaults = getPatchApiDataentitiesDataEntityNameDocumentsIdMutationOptions<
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

export function getPostApiDataentitiesDataEntityNameDocumentsIdClustersMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/documents/{id}/clusters', 'POST'] as const
}

export function getPostApiDataentitiesDataEntityNameDocumentsIdClustersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['clusters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['clusters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['clusters']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['clusters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDataentitiesDataEntityNameDocumentsIdClustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .documents(params2)
        .clusters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDataentitiesDataEntityNameDocumentsIdClusters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['clusters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.dataentities>['documents']
              >['clusters']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['clusters']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['clusters']['post']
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
  const mutationDefaults = getPostApiDataentitiesDataEntityNameDocumentsIdClustersMutationOptions<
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

export function getApiDataentitiesDataEntityNameDocumentsIdVersionsQueryKey(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/dataentities/{dataEntityName}/documents/{id}/versions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiDataentitiesDataEntityNameDocumentsIdVersionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDataentitiesDataEntityNameDocumentsIdVersionsQueryKey>
  >({
    queryKey: getApiDataentitiesDataEntityNameDocumentsIdVersionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .documents(params2)
        .versions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDataentitiesDataEntityNameDocumentsIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesDataEntityNameDocumentsIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiDataentitiesDataEntityNameDocumentsIdVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDataentitiesDataEntityNameDocumentsIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesDataEntityNameDocumentsIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiDataentitiesDataEntityNameDocumentsIdVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdQueryKey(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
  >[0],
) {
  return [
    'api',
    '/api/dataentities/{dataEntityName}/documents/{id}/versions/{versionId}',
    params,
    params2,
    params3,
  ] as const
}

export function getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdQueryKey>
  >({
    queryKey: getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .documents(params2)
        .versions(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDataentitiesDataEntityNameDocumentsIdVersionsVersionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
  >[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdQueryOptions<TData, TError>(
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

export function useSuspenseApiDataentitiesDataEntityNameDocumentsIdVersionsVersionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
  >[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdQueryOptions<TData, TError>(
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

export function getPutApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdMutationKey() {
  return [
    'api',
    '/api/dataentities/{dataEntityName}/documents/{id}/versions/{versionId}',
    'PUT',
  ] as const
}

export function getPutApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
        >['put']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .documents(params2)
        .versions(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDataentitiesDataEntityNameDocumentsIdVersionsVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
            >['put']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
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
    getPutApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdMutationOptions<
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

export function getApiDataentitiesDataEntityNameIndicesQueryKey(
  params: Parameters<typeof client.api.dataentities>[0],
) {
  return ['api', '/api/dataentities/{dataEntityName}/indices', params] as const
}

export function getApiDataentitiesDataEntityNameIndicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: Parameters<ReturnType<typeof client.api.dataentities>['indices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDataentitiesDataEntityNameIndicesQueryKey>
  >({
    queryKey: getApiDataentitiesDataEntityNameIndicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .indices.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDataentitiesDataEntityNameIndices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesDataEntityNameIndicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.dataentities>['indices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiDataentitiesDataEntityNameIndicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDataentitiesDataEntityNameIndices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesDataEntityNameIndicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.dataentities>['indices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiDataentitiesDataEntityNameIndicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiDataentitiesDataEntityNameIndicesMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/indices', 'PUT'] as const
}

export function getPutApiDataentitiesDataEntityNameIndicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.dataentities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.dataentities>['indices']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.dataentities>['indices']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDataentitiesDataEntityNameIndicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.dataentities(params).indices.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDataentitiesDataEntityNameIndices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.dataentities>['indices']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.dataentities>['indices']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiDataentitiesDataEntityNameIndicesMutationOptions<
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

export function getApiDataentitiesDataEntityNameIndicesIndexNameQueryKey(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['indices']>[0],
) {
  return [
    'api',
    '/api/dataentities/{dataEntityName}/indices/{index_name}',
    params,
    params2,
  ] as const
}

export function getApiDataentitiesDataEntityNameIndicesIndexNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['indices']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDataentitiesDataEntityNameIndicesIndexNameQueryKey>
  >({
    queryKey: getApiDataentitiesDataEntityNameIndicesIndexNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .indices(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDataentitiesDataEntityNameIndicesIndexName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['indices']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesDataEntityNameIndicesIndexNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiDataentitiesDataEntityNameIndicesIndexNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDataentitiesDataEntityNameIndicesIndexName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['indices']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesDataEntityNameIndicesIndexNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiDataentitiesDataEntityNameIndicesIndexNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiDataentitiesDataEntityNameIndicesIndexNameMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/indices/{index_name}', 'DELETE'] as const
}

export function getDeleteApiDataentitiesDataEntityNameIndicesIndexNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['indices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDataentitiesDataEntityNameIndicesIndexNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .indices(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDataentitiesDataEntityNameIndicesIndexName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['indices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']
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
  const mutationDefaults = getDeleteApiDataentitiesDataEntityNameIndicesIndexNameMutationOptions<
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

export function getApiDataentitiesDataEntityNameSchemasQueryKey(
  params: Parameters<typeof client.api.dataentities>[0],
) {
  return ['api', '/api/dataentities/{dataEntityName}/schemas', params] as const
}

export function getApiDataentitiesDataEntityNameSchemasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: Parameters<ReturnType<typeof client.api.dataentities>['schemas']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDataentitiesDataEntityNameSchemasQueryKey>
  >({
    queryKey: getApiDataentitiesDataEntityNameSchemasQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .schemas.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDataentitiesDataEntityNameSchemas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesDataEntityNameSchemasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.dataentities>['schemas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiDataentitiesDataEntityNameSchemasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDataentitiesDataEntityNameSchemas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesDataEntityNameSchemasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.dataentities>['schemas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiDataentitiesDataEntityNameSchemasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiDataentitiesDataEntityNameSchemasSchemaNameQueryKey(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['schemas']>[0],
) {
  return [
    'api',
    '/api/dataentities/{dataEntityName}/schemas/{schemaName}',
    params,
    params2,
  ] as const
}

export function getApiDataentitiesDataEntityNameSchemasSchemaNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['schemas']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDataentitiesDataEntityNameSchemasSchemaNameQueryKey>
  >({
    queryKey: getApiDataentitiesDataEntityNameSchemasSchemaNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .schemas(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDataentitiesDataEntityNameSchemasSchemaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['schemas']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesDataEntityNameSchemasSchemaNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiDataentitiesDataEntityNameSchemasSchemaNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDataentitiesDataEntityNameSchemasSchemaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['schemas']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesDataEntityNameSchemasSchemaNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiDataentitiesDataEntityNameSchemasSchemaNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiDataentitiesDataEntityNameSchemasSchemaNameMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/schemas/{schemaName}', 'PUT'] as const
}

export function getPutApiDataentitiesDataEntityNameSchemasSchemaNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['schemas']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDataentitiesDataEntityNameSchemasSchemaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .schemas(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDataentitiesDataEntityNameSchemasSchemaName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['schemas']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']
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
  const mutationDefaults = getPutApiDataentitiesDataEntityNameSchemasSchemaNameMutationOptions<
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

export function getDeleteApiDataentitiesDataEntityNameSchemasSchemaNameMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/schemas/{schemaName}', 'DELETE'] as const
}

export function getDeleteApiDataentitiesDataEntityNameSchemasSchemaNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['schemas']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDataentitiesDataEntityNameSchemasSchemaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .schemas(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDataentitiesDataEntityNameSchemasSchemaName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['schemas']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']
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
  const mutationDefaults = getDeleteApiDataentitiesDataEntityNameSchemasSchemaNameMutationOptions<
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

export function getApiDataentitiesDataEntityNameScrollQueryKey(
  params: Parameters<typeof client.api.dataentities>[0],
  options: Parameters<ReturnType<typeof client.api.dataentities>['scroll']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/dataentities/{dataEntityName}/scroll', params, keyArgs] as const
}

export function getApiDataentitiesDataEntityNameScrollQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: Parameters<ReturnType<typeof client.api.dataentities>['scroll']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDataentitiesDataEntityNameScrollQueryKey>
  >({
    queryKey: getApiDataentitiesDataEntityNameScrollQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .scroll.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDataentitiesDataEntityNameScroll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesDataEntityNameScrollQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.dataentities>['scroll']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiDataentitiesDataEntityNameScrollQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDataentitiesDataEntityNameScroll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesDataEntityNameScrollQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.dataentities>['scroll']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiDataentitiesDataEntityNameScrollQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiDataentitiesDataEntityNameSearchQueryKey(
  params: Parameters<typeof client.api.dataentities>[0],
  options: Parameters<ReturnType<typeof client.api.dataentities>['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/dataentities/{dataEntityName}/search', params, keyArgs] as const
}

export function getApiDataentitiesDataEntityNameSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: Parameters<ReturnType<typeof client.api.dataentities>['search']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDataentitiesDataEntityNameSearchQueryKey>
  >({
    queryKey: getApiDataentitiesDataEntityNameSearchQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .search.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDataentitiesDataEntityNameSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesDataEntityNameSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.dataentities>['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiDataentitiesDataEntityNameSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDataentitiesDataEntityNameSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesDataEntityNameSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.dataentities>['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiDataentitiesDataEntityNameSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
