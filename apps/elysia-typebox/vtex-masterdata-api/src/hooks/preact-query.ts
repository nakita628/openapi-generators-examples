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

export function getApiDataentitiesQueryKey() {
  return ['api', '/api/dataentities'] as const
}

export function getApiDataentitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.dataentities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.dataentities.get>>['error'], null>,
>(options: Parameters<typeof client.api.dataentities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.dataentities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiDataentitiesQueryKey>
  >({
    queryKey: getApiDataentitiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.dataentities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiDataentities<
  TData = Extract<Awaited<ReturnType<typeof client.api.dataentities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.dataentities.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.dataentities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.dataentities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiDataentitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiDataentities<
  TData = Extract<Awaited<ReturnType<typeof client.api.dataentities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.dataentities.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.dataentities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.dataentities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiDataentitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiDataentitiesAcronymQueryKey(
  params: Parameters<typeof client.api.dataentities>[0],
) {
  return ['api', '/api/dataentities/{acronym}', params] as const
}

export function getApiDataentitiesAcronymQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: Parameters<ReturnType<typeof client.api.dataentities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDataentitiesAcronymQueryKey>
  >({
    queryKey: getApiDataentitiesAcronymQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDataentitiesAcronym<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesAcronymQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.dataentities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiDataentitiesAcronymQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDataentitiesAcronym<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesAcronymQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.dataentities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiDataentitiesAcronymQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiDataentitiesAcronymDocumentsMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents', 'PUT'] as const
}

export function getPutApiDataentitiesAcronymDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.dataentities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['put']>[0]
      options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDataentitiesAcronymDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.dataentities(params).documents.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDataentitiesAcronymDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['put']>[0]
          options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiDataentitiesAcronymDocumentsMutationOptions<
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

export function getPostApiDataentitiesAcronymDocumentsMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents', 'POST'] as const
}

export function getPostApiDataentitiesAcronymDocumentsMutationOptions<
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
    mutationKey: getPostApiDataentitiesAcronymDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.dataentities(params).documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDataentitiesAcronymDocuments<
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
  const mutationDefaults = getPostApiDataentitiesAcronymDocumentsMutationOptions<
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

export function getPatchApiDataentitiesAcronymDocumentsMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents', 'PATCH'] as const
}

export function getPatchApiDataentitiesAcronymDocumentsMutationOptions<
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
    mutationKey: getPatchApiDataentitiesAcronymDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.dataentities(params).documents.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiDataentitiesAcronymDocuments<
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
  const mutationDefaults = getPatchApiDataentitiesAcronymDocumentsMutationOptions<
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

export function getApiDataentitiesAcronymDocumentsIdQueryKey(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
) {
  return ['api', '/api/dataentities/{acronym}/documents/{id}', params, params2] as const
}

export function getApiDataentitiesAcronymDocumentsIdQueryOptions<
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
    ReturnType<typeof getApiDataentitiesAcronymDocumentsIdQueryKey>
  >({
    queryKey: getApiDataentitiesAcronymDocumentsIdQueryKey(params, params2),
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

export function useApiDataentitiesAcronymDocumentsId<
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
        ReturnType<typeof getApiDataentitiesAcronymDocumentsIdQueryKey>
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
      ...getApiDataentitiesAcronymDocumentsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDataentitiesAcronymDocumentsId<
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
        ReturnType<typeof getApiDataentitiesAcronymDocumentsIdQueryKey>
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
      ...getApiDataentitiesAcronymDocumentsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiDataentitiesAcronymDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}', 'PUT'] as const
}

export function getPutApiDataentitiesAcronymDocumentsIdMutationOptions<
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
    mutationKey: getPutApiDataentitiesAcronymDocumentsIdMutationKey(),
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

export function usePutApiDataentitiesAcronymDocumentsId<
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
  const mutationDefaults = getPutApiDataentitiesAcronymDocumentsIdMutationOptions<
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

export function getDeleteApiDataentitiesAcronymDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}', 'DELETE'] as const
}

export function getDeleteApiDataentitiesAcronymDocumentsIdMutationOptions<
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
    mutationKey: getDeleteApiDataentitiesAcronymDocumentsIdMutationKey(),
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

export function useDeleteApiDataentitiesAcronymDocumentsId<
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
  const mutationDefaults = getDeleteApiDataentitiesAcronymDocumentsIdMutationOptions<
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

export function getPatchApiDataentitiesAcronymDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}', 'PATCH'] as const
}

export function getPatchApiDataentitiesAcronymDocumentsIdMutationOptions<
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
    mutationKey: getPatchApiDataentitiesAcronymDocumentsIdMutationKey(),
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

export function usePatchApiDataentitiesAcronymDocumentsId<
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
  const mutationDefaults = getPatchApiDataentitiesAcronymDocumentsIdMutationOptions<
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

export function getPostApiDataentitiesAcronymDocumentsIdClustersMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/clusters', 'POST'] as const
}

export function getPostApiDataentitiesAcronymDocumentsIdClustersMutationOptions<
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
    mutationKey: getPostApiDataentitiesAcronymDocumentsIdClustersMutationKey(),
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

export function usePostApiDataentitiesAcronymDocumentsIdClusters<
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
  const mutationDefaults = getPostApiDataentitiesAcronymDocumentsIdClustersMutationOptions<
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

export function getPutApiDataentitiesAcronymDocumentsIdScoreMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/score', 'PUT'] as const
}

export function getPutApiDataentitiesAcronymDocumentsIdScoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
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
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDataentitiesAcronymDocumentsIdScoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .documents(params2)
        .score.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDataentitiesAcronymDocumentsIdScore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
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
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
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
  const mutationDefaults = getPutApiDataentitiesAcronymDocumentsIdScoreMutationOptions<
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

export function getPutApiDataentitiesAcronymDocumentsIdScoreFieldNameMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/score/{field-name}', 'PUT'] as const
}

export function getPutApiDataentitiesAcronymDocumentsIdScoreFieldNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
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
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
        >['put']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDataentitiesAcronymDocumentsIdScoreFieldNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .documents(params2)
        .score(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDataentitiesAcronymDocumentsIdScoreFieldName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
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
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
            >['put']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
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
  const mutationDefaults = getPutApiDataentitiesAcronymDocumentsIdScoreFieldNameMutationOptions<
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

export function getDeleteApiDataentitiesAcronymDocumentsIdScoreFieldNameMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/score/{field-name}', 'DELETE'] as const
}

export function getDeleteApiDataentitiesAcronymDocumentsIdScoreFieldNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDataentitiesAcronymDocumentsIdScoreFieldNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .documents(params2)
        .score(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDataentitiesAcronymDocumentsIdScoreFieldName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
            >['delete']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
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
  const mutationDefaults = getDeleteApiDataentitiesAcronymDocumentsIdScoreFieldNameMutationOptions<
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

export function getApiDataentitiesAcronymDocumentsIdVersionsQueryKey(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
) {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/versions', params, params2] as const
}

export function getApiDataentitiesAcronymDocumentsIdVersionsQueryOptions<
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
    ReturnType<typeof getApiDataentitiesAcronymDocumentsIdVersionsQueryKey>
  >({
    queryKey: getApiDataentitiesAcronymDocumentsIdVersionsQueryKey(params, params2),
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

export function useApiDataentitiesAcronymDocumentsIdVersions<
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
        ReturnType<typeof getApiDataentitiesAcronymDocumentsIdVersionsQueryKey>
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
      ...getApiDataentitiesAcronymDocumentsIdVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDataentitiesAcronymDocumentsIdVersions<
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
        ReturnType<typeof getApiDataentitiesAcronymDocumentsIdVersionsQueryKey>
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
      ...getApiDataentitiesAcronymDocumentsIdVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiDataentitiesAcronymDocumentsIdVersionsVersionIdQueryKey(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
  >[0],
) {
  return [
    'api',
    '/api/dataentities/{acronym}/documents/{id}/versions/{versionId}',
    params,
    params2,
    params3,
  ] as const
}

export function getApiDataentitiesAcronymDocumentsIdVersionsVersionIdQueryOptions<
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
    ReturnType<typeof getApiDataentitiesAcronymDocumentsIdVersionsVersionIdQueryKey>
  >({
    queryKey: getApiDataentitiesAcronymDocumentsIdVersionsVersionIdQueryKey(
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

export function useApiDataentitiesAcronymDocumentsIdVersionsVersionId<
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
        ReturnType<typeof getApiDataentitiesAcronymDocumentsIdVersionsVersionIdQueryKey>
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
      ...getApiDataentitiesAcronymDocumentsIdVersionsVersionIdQueryOptions<TData, TError>(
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

export function useSuspenseApiDataentitiesAcronymDocumentsIdVersionsVersionId<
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
        ReturnType<typeof getApiDataentitiesAcronymDocumentsIdVersionsVersionIdQueryKey>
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
      ...getApiDataentitiesAcronymDocumentsIdVersionsVersionIdQueryOptions<TData, TError>(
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

export function getPutApiDataentitiesAcronymDocumentsIdVersionsVersionIdMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/versions/{versionId}', 'PUT'] as const
}

export function getPutApiDataentitiesAcronymDocumentsIdVersionsVersionIdMutationOptions<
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
    mutationKey: getPutApiDataentitiesAcronymDocumentsIdVersionsVersionIdMutationKey(),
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

export function usePutApiDataentitiesAcronymDocumentsIdVersionsVersionId<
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
  const mutationDefaults = getPutApiDataentitiesAcronymDocumentsIdVersionsVersionIdMutationOptions<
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

export function getPostApiDataentitiesAcronymDocumentsIdFieldAttachmentsMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/{field}/attachments', 'POST'] as const
}

export function getPostApiDataentitiesAcronymDocumentsIdFieldAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
        >['attachments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
          >['attachments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
        >['attachments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
        >['attachments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDataentitiesAcronymDocumentsIdFieldAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .documents(params2)(params3)
        .attachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDataentitiesAcronymDocumentsIdFieldAttachments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
        >['attachments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
              >['attachments']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
            >['attachments']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
            >['attachments']['post']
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
  const mutationDefaults = getPostApiDataentitiesAcronymDocumentsIdFieldAttachmentsMutationOptions<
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

export function getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameQueryKey(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>['attachments']
  >[0],
) {
  return [
    'api',
    '/api/dataentities/{acronym}/documents/{id}/{field}/attachments/{file-name}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
          >['attachments']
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
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
          >['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>['attachments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>['attachments']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
            >['attachments']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameQueryKey>
  >({
    queryKey: getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .documents(params2)(params3)
        .attachments(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
          >['attachments']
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
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
          >['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>['attachments']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
                >['attachments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
        >['attachments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
          >['attachments']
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
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
          >['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>['attachments']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
                >['attachments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
        >['attachments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiDataentitiesAcronymScrollQueryKey(
  params: Parameters<typeof client.api.dataentities>[0],
) {
  return ['api', '/api/dataentities/{acronym}/scroll', params] as const
}

export function getApiDataentitiesAcronymScrollQueryOptions<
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
    ReturnType<typeof getApiDataentitiesAcronymScrollQueryKey>
  >({
    queryKey: getApiDataentitiesAcronymScrollQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .scroll.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDataentitiesAcronymScroll<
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
        ReturnType<typeof getApiDataentitiesAcronymScrollQueryKey>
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
      ...getApiDataentitiesAcronymScrollQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDataentitiesAcronymScroll<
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
        ReturnType<typeof getApiDataentitiesAcronymScrollQueryKey>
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
      ...getApiDataentitiesAcronymScrollQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiDataentitiesAcronymSearchQueryKey(
  params: Parameters<typeof client.api.dataentities>[0],
  options: Parameters<ReturnType<typeof client.api.dataentities>['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/dataentities/{acronym}/search', params, keyArgs] as const
}

export function getApiDataentitiesAcronymSearchQueryOptions<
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
    ReturnType<typeof getApiDataentitiesAcronymSearchQueryKey>
  >({
    queryKey: getApiDataentitiesAcronymSearchQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .dataentities(params)
        .search.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDataentitiesAcronymSearch<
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
        ReturnType<typeof getApiDataentitiesAcronymSearchQueryKey>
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
      ...getApiDataentitiesAcronymSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDataentitiesAcronymSearch<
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
        ReturnType<typeof getApiDataentitiesAcronymSearchQueryKey>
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
      ...getApiDataentitiesAcronymSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
