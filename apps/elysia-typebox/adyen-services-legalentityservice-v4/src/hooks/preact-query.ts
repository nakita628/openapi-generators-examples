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

export function getBusinessLinesKey() {
  return ['businessLines'] as const
}

export function getDocumentsKey() {
  return ['documents'] as const
}

export function getLegalEntitiesKey() {
  return ['legalEntities'] as const
}

export function getThemesKey() {
  return ['themes'] as const
}

export function getTransferInstrumentsKey() {
  return ['transferInstruments'] as const
}

export function getPostBusinessLinesMutationKey() {
  return ['businessLines', '/businessLines', 'POST'] as const
}

export function getPostBusinessLinesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.businessLines.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.businessLines.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.businessLines.post>[0]
      options?: Parameters<typeof client.businessLines.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBusinessLinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businessLines.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBusinessLines<
  TError = Exclude<Awaited<ReturnType<typeof client.businessLines.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.businessLines.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.businessLines.post>[0]
          options?: Parameters<typeof client.businessLines.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBusinessLinesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBusinessLinesIdQueryKey(params: Parameters<typeof client.businessLines>[0]) {
  return ['businessLines', '/businessLines/{id}', params] as const
}

export function getBusinessLinesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businessLines>[0],
  options?: Parameters<ReturnType<typeof client.businessLines>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessLinesIdQueryKey>
  >({
    queryKey: getBusinessLinesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .businessLines(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessLinesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businessLines>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessLinesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.businessLines>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBusinessLinesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBusinessLinesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businessLines>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessLinesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.businessLines>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBusinessLinesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteBusinessLinesIdMutationKey() {
  return ['businessLines', '/businessLines/{id}', 'DELETE'] as const
}

export function getDeleteBusinessLinesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businessLines>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businessLines>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.businessLines>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.businessLines>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBusinessLinesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businessLines(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBusinessLinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businessLines>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businessLines>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.businessLines>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.businessLines>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBusinessLinesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchBusinessLinesIdMutationKey() {
  return ['businessLines', '/businessLines/{id}', 'PATCH'] as const
}

export function getPatchBusinessLinesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businessLines>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businessLines>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.businessLines>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.businessLines>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBusinessLinesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businessLines(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBusinessLinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businessLines>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businessLines>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.businessLines>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.businessLines>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBusinessLinesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDocumentsMutationKey() {
  return ['documents', '/documents', 'POST'] as const
}

export function getPostDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.documents.post>[0]
      options?: Parameters<typeof client.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.documents.post>[0]
          options?: Parameters<typeof client.documents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDocumentsIdQueryKey(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents/{id}', params, keyArgs] as const
}

export function getDocumentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsIdQueryKey>
  >({
    queryKey: getDocumentsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDocumentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDocumentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteDocumentsIdMutationKey() {
  return ['documents', '/documents/{id}', 'DELETE'] as const
}

export function getDeleteDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDocumentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDocumentsIdMutationKey() {
  return ['documents', '/documents/{id}', 'PATCH'] as const
}

export function getPatchDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.documents>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.documents>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.documents>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDocumentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLegalEntitiesMutationKey() {
  return ['legalEntities', '/legalEntities', 'POST'] as const
}

export function getPostLegalEntitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.legalEntities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.legalEntities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.legalEntities.post>[0]
      options?: Parameters<typeof client.legalEntities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.legalEntities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.legalEntities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.legalEntities.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.legalEntities.post>[0]
          options?: Parameters<typeof client.legalEntities.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLegalEntitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLegalEntitiesIdQueryKey(params: Parameters<typeof client.legalEntities>[0]) {
  return ['legalEntities', '/legalEntities/{id}', params] as const
}

export function getLegalEntitiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: Parameters<ReturnType<typeof client.legalEntities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLegalEntitiesIdQueryKey>
  >({
    queryKey: getLegalEntitiesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .legalEntities(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLegalEntitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalEntitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legalEntities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLegalEntitiesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLegalEntitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalEntitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legalEntities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLegalEntitiesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchLegalEntitiesIdMutationKey() {
  return ['legalEntities', '/legalEntities/{id}', 'PATCH'] as const
}

export function getPatchLegalEntitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legalEntities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legalEntities>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.legalEntities>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.legalEntities>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLegalEntitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.legalEntities(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legalEntities>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.legalEntities>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.legalEntities>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchLegalEntitiesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceQueryKey(
  params: Parameters<typeof client.legalEntities>[0],
  params2: Parameters<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'legalEntities',
    '/legalEntities/{id}/acceptedTermsOfServiceDocument/{termsofserviceacceptancereference}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  params2: Parameters<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceQueryKey
    >
  >({
    queryKey:
      getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .legalEntities(params)
        .acceptedTermsOfServiceDocument(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereference<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  params2: Parameters<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereference<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  params2: Parameters<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLegalEntitiesIdBusinessLinesQueryKey(
  params: Parameters<typeof client.legalEntities>[0],
) {
  return ['legalEntities', '/legalEntities/{id}/businessLines', params] as const
}

export function getLegalEntitiesIdBusinessLinesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: Parameters<ReturnType<typeof client.legalEntities>['businessLines']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLegalEntitiesIdBusinessLinesQueryKey>
  >({
    queryKey: getLegalEntitiesIdBusinessLinesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .legalEntities(params)
        .businessLines.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLegalEntitiesIdBusinessLines<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalEntitiesIdBusinessLinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legalEntities>['businessLines']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLegalEntitiesIdBusinessLinesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLegalEntitiesIdBusinessLines<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalEntitiesIdBusinessLinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legalEntities>['businessLines']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLegalEntitiesIdBusinessLinesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLegalEntitiesIdCheckTaxElectronicDeliveryConsentMutationKey() {
  return ['legalEntities', '/legalEntities/{id}/checkTaxElectronicDeliveryConsent', 'POST'] as const
}

export function getPostLegalEntitiesIdCheckTaxElectronicDeliveryConsentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legalEntities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdCheckTaxElectronicDeliveryConsentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(params)
        .checkTaxElectronicDeliveryConsent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdCheckTaxElectronicDeliveryConsent<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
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
  const mutationDefaults = getPostLegalEntitiesIdCheckTaxElectronicDeliveryConsentMutationOptions<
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

export function getPostLegalEntitiesIdCheckVerificationErrorsMutationKey() {
  return ['legalEntities', '/legalEntities/{id}/checkVerificationErrors', 'POST'] as const
}

export function getPostLegalEntitiesIdCheckVerificationErrorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legalEntities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdCheckVerificationErrorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(params)
        .checkVerificationErrors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdCheckVerificationErrors<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']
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
  const mutationDefaults = getPostLegalEntitiesIdCheckVerificationErrorsMutationOptions<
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

export function getPostLegalEntitiesIdConfirmDataReviewMutationKey() {
  return ['legalEntities', '/legalEntities/{id}/confirmDataReview', 'POST'] as const
}

export function getPostLegalEntitiesIdConfirmDataReviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['confirmDataReview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legalEntities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legalEntities>['confirmDataReview']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.legalEntities>['confirmDataReview']['post']>[0]
      options?: Parameters<ReturnType<typeof client.legalEntities>['confirmDataReview']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdConfirmDataReviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(params)
        .confirmDataReview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdConfirmDataReview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['confirmDataReview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legalEntities>['confirmDataReview']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.legalEntities>['confirmDataReview']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.legalEntities>['confirmDataReview']['post']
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
  const mutationDefaults = getPostLegalEntitiesIdConfirmDataReviewMutationOptions<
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

export function getPostLegalEntitiesIdOnboardingLinksMutationKey() {
  return ['legalEntities', '/legalEntities/{id}/onboardingLinks', 'POST'] as const
}

export function getPostLegalEntitiesIdOnboardingLinksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legalEntities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdOnboardingLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.legalEntities(params).onboardingLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdOnboardingLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.legalEntities>['onboardingLinks']['post']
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
  const mutationDefaults = getPostLegalEntitiesIdOnboardingLinksMutationOptions<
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

export function getLegalEntitiesIdPciQuestionnairesQueryKey(
  params: Parameters<typeof client.legalEntities>[0],
) {
  return ['legalEntities', '/legalEntities/{id}/pciQuestionnaires', params] as const
}

export function getLegalEntitiesIdPciQuestionnairesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: Parameters<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLegalEntitiesIdPciQuestionnairesQueryKey>
  >({
    queryKey: getLegalEntitiesIdPciQuestionnairesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .legalEntities(params)
        .pciQuestionnaires.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLegalEntitiesIdPciQuestionnaires<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalEntitiesIdPciQuestionnairesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLegalEntitiesIdPciQuestionnairesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLegalEntitiesIdPciQuestionnaires<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalEntitiesIdPciQuestionnairesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLegalEntitiesIdPciQuestionnairesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesMutationKey() {
  return [
    'legalEntities',
    '/legalEntities/{id}/pciQuestionnaires/generatePciTemplates',
    'POST',
  ] as const
}

export function getPostLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['generatePciTemplates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legalEntities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.legalEntities
          >['pciQuestionnaires']['generatePciTemplates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['generatePciTemplates']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['generatePciTemplates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(params)
        .pciQuestionnaires.generatePciTemplates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdPciQuestionnairesGeneratePciTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['generatePciTemplates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.legalEntities
              >['pciQuestionnaires']['generatePciTemplates']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.legalEntities
            >['pciQuestionnaires']['generatePciTemplates']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.legalEntities
            >['pciQuestionnaires']['generatePciTemplates']['post']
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
    getPostLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesMutationOptions<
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

export function getPostLegalEntitiesIdPciQuestionnairesSignPciTemplatesMutationKey() {
  return [
    'legalEntities',
    '/legalEntities/{id}/pciQuestionnaires/signPciTemplates',
    'POST',
  ] as const
}

export function getPostLegalEntitiesIdPciQuestionnairesSignPciTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signPciTemplates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legalEntities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signPciTemplates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signPciTemplates']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signPciTemplates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdPciQuestionnairesSignPciTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(params)
        .pciQuestionnaires.signPciTemplates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdPciQuestionnairesSignPciTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signPciTemplates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.legalEntities
              >['pciQuestionnaires']['signPciTemplates']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signPciTemplates']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signPciTemplates']['post']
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
  const mutationDefaults = getPostLegalEntitiesIdPciQuestionnairesSignPciTemplatesMutationOptions<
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

export function getPostLegalEntitiesIdPciQuestionnairesSigningRequiredMutationKey() {
  return ['legalEntities', '/legalEntities/{id}/pciQuestionnaires/signingRequired', 'POST'] as const
}

export function getPostLegalEntitiesIdPciQuestionnairesSigningRequiredMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signingRequired']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legalEntities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signingRequired']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signingRequired']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signingRequired']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdPciQuestionnairesSigningRequiredMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(params)
        .pciQuestionnaires.signingRequired.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdPciQuestionnairesSigningRequired<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signingRequired']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.legalEntities
              >['pciQuestionnaires']['signingRequired']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signingRequired']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signingRequired']['post']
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
  const mutationDefaults = getPostLegalEntitiesIdPciQuestionnairesSigningRequiredMutationOptions<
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

export function getLegalEntitiesIdPciQuestionnairesPciidQueryKey(
  params: Parameters<typeof client.legalEntities>[0],
  params2: Parameters<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>[0],
) {
  return [
    'legalEntities',
    '/legalEntities/{id}/pciQuestionnaires/{pciid}',
    params,
    params2,
  ] as const
}

export function getLegalEntitiesIdPciQuestionnairesPciidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  params2: Parameters<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLegalEntitiesIdPciQuestionnairesPciidQueryKey>
  >({
    queryKey: getLegalEntitiesIdPciQuestionnairesPciidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .legalEntities(params)
        .pciQuestionnaires(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLegalEntitiesIdPciQuestionnairesPciid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  params2: Parameters<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalEntitiesIdPciQuestionnairesPciidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLegalEntitiesIdPciQuestionnairesPciidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLegalEntitiesIdPciQuestionnairesPciid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  params2: Parameters<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalEntitiesIdPciQuestionnairesPciidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLegalEntitiesIdPciQuestionnairesPciidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLegalEntitiesIdSetTaxElectronicDeliveryConsentMutationKey() {
  return ['legalEntities', '/legalEntities/{id}/setTaxElectronicDeliveryConsent', 'POST'] as const
}

export function getPostLegalEntitiesIdSetTaxElectronicDeliveryConsentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legalEntities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdSetTaxElectronicDeliveryConsentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(params)
        .setTaxElectronicDeliveryConsent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdSetTaxElectronicDeliveryConsent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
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
  const mutationDefaults = getPostLegalEntitiesIdSetTaxElectronicDeliveryConsentMutationOptions<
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

export function getPostLegalEntitiesIdTermsOfServiceMutationKey() {
  return ['legalEntities', '/legalEntities/{id}/termsOfService', 'POST'] as const
}

export function getPostLegalEntitiesIdTermsOfServiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legalEntities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.legalEntities>['termsOfService']['post']>[0]
      options?: Parameters<ReturnType<typeof client.legalEntities>['termsOfService']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdTermsOfServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.legalEntities(params).termsOfService.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdTermsOfService<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.legalEntities>['termsOfService']['post']>[0]
          options?: Parameters<ReturnType<typeof client.legalEntities>['termsOfService']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLegalEntitiesIdTermsOfServiceMutationOptions<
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

export function getPatchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidMutationKey() {
  return [
    'legalEntities',
    '/legalEntities/{id}/termsOfService/{termsofservicedocumentid}',
    'PATCH',
  ] as const
}

export function getPatchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legalEntities>[0],
  params2: Parameters<ReturnType<typeof client.legalEntities>['termsOfService']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(params)
        .termsOfService(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLegalEntitiesIdTermsOfServiceTermsofservicedocumentid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legalEntities>[0],
  params2: Parameters<ReturnType<typeof client.legalEntities>['termsOfService']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']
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
    getPatchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidMutationOptions<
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

export function getLegalEntitiesIdTermsOfServiceAcceptanceInfosQueryKey(
  params: Parameters<typeof client.legalEntities>[0],
) {
  return ['legalEntities', '/legalEntities/{id}/termsOfServiceAcceptanceInfos', params] as const
}

export function getLegalEntitiesIdTermsOfServiceAcceptanceInfosQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: Parameters<
    ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLegalEntitiesIdTermsOfServiceAcceptanceInfosQueryKey>
  >({
    queryKey: getLegalEntitiesIdTermsOfServiceAcceptanceInfosQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .legalEntities(params)
        .termsOfServiceAcceptanceInfos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLegalEntitiesIdTermsOfServiceAcceptanceInfos<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalEntitiesIdTermsOfServiceAcceptanceInfosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLegalEntitiesIdTermsOfServiceAcceptanceInfosQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLegalEntitiesIdTermsOfServiceAcceptanceInfos<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalEntitiesIdTermsOfServiceAcceptanceInfosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLegalEntitiesIdTermsOfServiceAcceptanceInfosQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLegalEntitiesIdTermsOfServiceStatusQueryKey(
  params: Parameters<typeof client.legalEntities>[0],
) {
  return ['legalEntities', '/legalEntities/{id}/termsOfServiceStatus', params] as const
}

export function getLegalEntitiesIdTermsOfServiceStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: Parameters<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLegalEntitiesIdTermsOfServiceStatusQueryKey>
  >({
    queryKey: getLegalEntitiesIdTermsOfServiceStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .legalEntities(params)
        .termsOfServiceStatus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLegalEntitiesIdTermsOfServiceStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalEntitiesIdTermsOfServiceStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLegalEntitiesIdTermsOfServiceStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLegalEntitiesIdTermsOfServiceStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalEntitiesIdTermsOfServiceStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLegalEntitiesIdTermsOfServiceStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getThemesQueryKey() {
  return ['themes', '/themes'] as const
}

export function getThemesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.themes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.themes.get>>['error'], null>,
>(options?: Parameters<typeof client.themes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.themes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getThemesQueryKey>
  >({
    queryKey: getThemesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.themes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThemes<
  TData = Extract<Awaited<ReturnType<typeof client.themes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.themes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.themes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getThemesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.themes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getThemesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseThemes<
  TData = Extract<Awaited<ReturnType<typeof client.themes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.themes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.themes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getThemesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.themes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getThemesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getThemesIdQueryKey(params: Parameters<typeof client.themes>[0]) {
  return ['themes', '/themes/{id}', params] as const
}

export function getThemesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.themes>[0],
  options?: Parameters<ReturnType<typeof client.themes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getThemesIdQueryKey>
  >({
    queryKey: getThemesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .themes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useThemesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.themes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.themes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getThemesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseThemesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.themes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.themes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getThemesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTransferInstrumentsMutationKey() {
  return ['transferInstruments', '/transferInstruments', 'POST'] as const
}

export function getPostTransferInstrumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transferInstruments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transferInstruments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transferInstruments.post>[0]
      options?: Parameters<typeof client.transferInstruments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferInstrumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transferInstruments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransferInstruments<
  TError = Exclude<Awaited<ReturnType<typeof client.transferInstruments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.transferInstruments.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.transferInstruments.post>[0]
          options?: Parameters<typeof client.transferInstruments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTransferInstrumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTransferInstrumentsIdQueryKey(
  params: Parameters<typeof client.transferInstruments>[0],
) {
  return ['transferInstruments', '/transferInstruments/{id}', params] as const
}

export function getTransferInstrumentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transferInstruments>[0],
  options?: Parameters<ReturnType<typeof client.transferInstruments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransferInstrumentsIdQueryKey>
  >({
    queryKey: getTransferInstrumentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .transferInstruments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTransferInstrumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transferInstruments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransferInstrumentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transferInstruments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTransferInstrumentsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTransferInstrumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transferInstruments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransferInstrumentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transferInstruments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTransferInstrumentsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteTransferInstrumentsIdMutationKey() {
  return ['transferInstruments', '/transferInstruments/{id}', 'DELETE'] as const
}

export function getDeleteTransferInstrumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transferInstruments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.transferInstruments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.transferInstruments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTransferInstrumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transferInstruments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTransferInstrumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transferInstruments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.transferInstruments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.transferInstruments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTransferInstrumentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchTransferInstrumentsIdMutationKey() {
  return ['transferInstruments', '/transferInstruments/{id}', 'PATCH'] as const
}

export function getPatchTransferInstrumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transferInstruments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transferInstruments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.transferInstruments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTransferInstrumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transferInstruments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTransferInstrumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transferInstruments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.transferInstruments>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.transferInstruments>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTransferInstrumentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostLegalEntitiesIdRequestPeriodicReviewMutationKey() {
  return ['legalEntities', '/legalEntities/{id}/requestPeriodicReview', 'POST'] as const
}

export function getPostLegalEntitiesIdRequestPeriodicReviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legalEntities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdRequestPeriodicReviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(params)
        .requestPeriodicReview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdRequestPeriodicReview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']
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
  const mutationDefaults = getPostLegalEntitiesIdRequestPeriodicReviewMutationOptions<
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
