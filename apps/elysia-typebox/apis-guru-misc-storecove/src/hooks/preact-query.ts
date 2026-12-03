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

export function getDiscoveryKey() {
  return ['discovery'] as const
}

export function getDocumentSubmissionsKey() {
  return ['document_submissions'] as const
}

export function getInvoiceSubmissionsKey() {
  return ['invoice_submissions'] as const
}

export function getLegalEntitiesKey() {
  return ['legal_entities'] as const
}

export function getPurchaseInvoicesKey() {
  return ['purchase_invoices'] as const
}

export function getReceivedDocumentsKey() {
  return ['received_documents'] as const
}

export function getWebhookInstancesKey() {
  return ['webhook_instances'] as const
}

export function getPostDiscoveryExistsMutationKey() {
  return ['discovery', '/discovery/exists', 'POST'] as const
}

export function getPostDiscoveryExistsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.exists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.discovery.exists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.discovery.exists.post>[0]
      options?: Parameters<typeof client.discovery.exists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDiscoveryExistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.discovery.exists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDiscoveryExists<
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.exists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.discovery.exists.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.discovery.exists.post>[0]
          options?: Parameters<typeof client.discovery.exists.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDiscoveryExistsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDiscoveryIdentifiersQueryKey() {
  return ['discovery', '/discovery/identifiers'] as const
}

export function getDiscoveryIdentifiersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.identifiers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.identifiers.get>>['error'], null>,
>(options?: Parameters<typeof client.discovery.identifiers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.discovery.identifiers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoveryIdentifiersQueryKey>
  >({
    queryKey: getDiscoveryIdentifiersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discovery.identifiers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoveryIdentifiers<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.identifiers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.identifiers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discovery.identifiers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryIdentifiersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discovery.identifiers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDiscoveryIdentifiersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDiscoveryIdentifiers<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.identifiers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.identifiers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discovery.identifiers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryIdentifiersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discovery.identifiers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDiscoveryIdentifiersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDiscoveryReceivesMutationKey() {
  return ['discovery', '/discovery/receives', 'POST'] as const
}

export function getPostDiscoveryReceivesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.receives.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.discovery.receives.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.discovery.receives.post>[0]
      options?: Parameters<typeof client.discovery.receives.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDiscoveryReceivesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.discovery.receives.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDiscoveryReceives<
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.receives.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.discovery.receives.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.discovery.receives.post>[0]
          options?: Parameters<typeof client.discovery.receives.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDiscoveryReceivesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDocumentSubmissionsMutationKey() {
  return ['document_submissions', '/document_submissions', 'POST'] as const
}

export function getPostDocumentSubmissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.document_submissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.document_submissions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.document_submissions.post>[0]
      options?: Parameters<typeof client.document_submissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentSubmissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.document_submissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentSubmissions<
  TError = Exclude<Awaited<ReturnType<typeof client.document_submissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.document_submissions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.document_submissions.post>[0]
          options?: Parameters<typeof client.document_submissions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDocumentSubmissionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDocumentSubmissionsGuidEvidenceEvidenceTypeQueryKey(
  params: Parameters<typeof client.document_submissions>[0],
  params2: Parameters<ReturnType<typeof client.document_submissions>['evidence']>[0],
) {
  return [
    'document_submissions',
    '/document_submissions/{guid}/evidence/{evidence_type}',
    params,
    params2,
  ] as const
}

export function getDocumentSubmissionsGuidEvidenceEvidenceTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.document_submissions>['evidence']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.document_submissions>['evidence']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.document_submissions>[0],
  params2: Parameters<ReturnType<typeof client.document_submissions>['evidence']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.document_submissions>['evidence']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.document_submissions>['evidence']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentSubmissionsGuidEvidenceEvidenceTypeQueryKey>
  >({
    queryKey: getDocumentSubmissionsGuidEvidenceEvidenceTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .document_submissions(params)
        .evidence(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDocumentSubmissionsGuidEvidenceEvidenceType<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.document_submissions>['evidence']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.document_submissions>['evidence']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.document_submissions>[0],
  params2: Parameters<ReturnType<typeof client.document_submissions>['evidence']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.document_submissions>['evidence']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentSubmissionsGuidEvidenceEvidenceTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.document_submissions>['evidence']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDocumentSubmissionsGuidEvidenceEvidenceTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentSubmissionsGuidEvidenceEvidenceType<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.document_submissions>['evidence']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.document_submissions>['evidence']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.document_submissions>[0],
  params2: Parameters<ReturnType<typeof client.document_submissions>['evidence']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.document_submissions>['evidence']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentSubmissionsGuidEvidenceEvidenceTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.document_submissions>['evidence']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentSubmissionsGuidEvidenceEvidenceTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostInvoiceSubmissionsMutationKey() {
  return ['invoice_submissions', '/invoice_submissions', 'POST'] as const
}

export function getPostInvoiceSubmissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invoice_submissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invoice_submissions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invoice_submissions.post>[0]
      options?: Parameters<typeof client.invoice_submissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoiceSubmissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoice_submissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoiceSubmissions<
  TError = Exclude<Awaited<ReturnType<typeof client.invoice_submissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.invoice_submissions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.invoice_submissions.post>[0]
          options?: Parameters<typeof client.invoice_submissions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvoiceSubmissionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInvoiceSubmissionsPreflightMutationKey() {
  return ['invoice_submissions', '/invoice_submissions/preflight', 'POST'] as const
}

export function getPostInvoiceSubmissionsPreflightMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.invoice_submissions.preflight.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.invoice_submissions.preflight.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.invoice_submissions.preflight.post>[0]
      options?: Parameters<typeof client.invoice_submissions.preflight.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoiceSubmissionsPreflightMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoice_submissions.preflight.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoiceSubmissionsPreflight<
  TError = Exclude<
    Awaited<ReturnType<typeof client.invoice_submissions.preflight.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.invoice_submissions.preflight.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.invoice_submissions.preflight.post>[0]
          options?: Parameters<typeof client.invoice_submissions.preflight.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvoiceSubmissionsPreflightMutationOptions<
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

export function getInvoiceSubmissionsGuidEvidenceQueryKey(
  params: Parameters<typeof client.invoice_submissions>[0],
) {
  return ['invoice_submissions', '/invoice_submissions/{guid}/evidence', params] as const
}

export function getInvoiceSubmissionsGuidEvidenceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invoice_submissions>['evidence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoice_submissions>['evidence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invoice_submissions>[0],
  options?: Parameters<ReturnType<typeof client.invoice_submissions>['evidence']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoice_submissions>['evidence']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInvoiceSubmissionsGuidEvidenceQueryKey>
  >({
    queryKey: getInvoiceSubmissionsGuidEvidenceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .invoice_submissions(params)
        .evidence.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInvoiceSubmissionsGuidEvidence<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invoice_submissions>['evidence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoice_submissions>['evidence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invoice_submissions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invoice_submissions>['evidence']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvoiceSubmissionsGuidEvidenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invoice_submissions>['evidence']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInvoiceSubmissionsGuidEvidenceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInvoiceSubmissionsGuidEvidence<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invoice_submissions>['evidence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoice_submissions>['evidence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invoice_submissions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invoice_submissions>['evidence']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvoiceSubmissionsGuidEvidenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invoice_submissions>['evidence']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInvoiceSubmissionsGuidEvidenceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLegalEntitiesMutationKey() {
  return ['legal_entities', '/legal_entities', 'POST'] as const
}

export function getPostLegalEntitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.legal_entities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.legal_entities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.legal_entities.post>[0]
      options?: Parameters<typeof client.legal_entities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.legal_entities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.legal_entities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.legal_entities.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.legal_entities.post>[0]
          options?: Parameters<typeof client.legal_entities.post>[1]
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

export function getLegalEntitiesIdQueryKey(params: Parameters<typeof client.legal_entities>[0]) {
  return ['legal_entities', '/legal_entities/{id}', params] as const
}

export function getLegalEntitiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legal_entities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  options?: Parameters<ReturnType<typeof client.legal_entities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legal_entities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLegalEntitiesIdQueryKey>
  >({
    queryKey: getLegalEntitiesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .legal_entities(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLegalEntitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legal_entities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legal_entities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalEntitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legal_entities>['get']>[0]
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
    Awaited<ReturnType<ReturnType<typeof client.legal_entities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legal_entities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalEntitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legal_entities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLegalEntitiesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteLegalEntitiesIdMutationKey() {
  return ['legal_entities', '/legal_entities/{id}', 'DELETE'] as const
}

export function getDeleteLegalEntitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_entities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legal_entities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legal_entities>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.legal_entities>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.legal_entities>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLegalEntitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.legal_entities(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_entities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_entities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legal_entities>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.legal_entities>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.legal_entities>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLegalEntitiesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchLegalEntitiesIdMutationKey() {
  return ['legal_entities', '/legal_entities/{id}', 'PATCH'] as const
}

export function getPatchLegalEntitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_entities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legal_entities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legal_entities>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.legal_entities>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.legal_entities>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLegalEntitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.legal_entities(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_entities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_entities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legal_entities>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.legal_entities>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.legal_entities>['patch']>[1]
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

export function getPostLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersMutationKey() {
  return [
    'legal_entities',
    '/legal_entities/{legal_entity_id}/additional_tax_identifiers',
    'POST',
  ] as const
}

export function getPostLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legal_entities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.legal_entities>['additional_tax_identifiers']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.legal_entities>['additional_tax_identifiers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legal_entities(params)
        .additional_tax_identifiers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesLegalEntityIdAdditionalTaxIdentifiers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_entities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.legal_entities>['additional_tax_identifiers']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.legal_entities>['additional_tax_identifiers']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.legal_entities>['additional_tax_identifiers']['post']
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
  const mutationDefaults = getPostLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersMutationOptions<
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

export function getLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdQueryKey(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>[0],
) {
  return [
    'legal_entities',
    '/legal_entities/{legal_entity_id}/additional_tax_identifiers/{id}',
    params,
    params2,
  ] as const
}

export function getLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdQueryKey>
  >({
    queryKey: getLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .legal_entities(params)
        .additional_tax_identifiers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.legal_entities>['additional_tax_identifiers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.legal_entities>['additional_tax_identifiers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdMutationKey() {
  return [
    'legal_entities',
    '/legal_entities/{legal_entity_id}/additional_tax_identifiers/{id}',
    'DELETE',
  ] as const
}

export function getDeleteLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.legal_entities>['additional_tax_identifiers']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legal_entities(params)
        .additional_tax_identifiers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.legal_entities>['additional_tax_identifiers']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.legal_entities>['additional_tax_identifiers']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.legal_entities>['additional_tax_identifiers']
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
    getDeleteLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdMutationOptions<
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

export function getPatchLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdMutationKey() {
  return [
    'legal_entities',
    '/legal_entities/{legal_entity_id}/additional_tax_identifiers/{id}',
    'PATCH',
  ] as const
}

export function getPatchLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.legal_entities>['additional_tax_identifiers']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legal_entities(params)
        .additional_tax_identifiers(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.legal_entities>['additional_tax_identifiers']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.legal_entities>['additional_tax_identifiers']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.legal_entities>['additional_tax_identifiers']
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
    getPatchLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdMutationOptions<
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

export function getPostLegalEntitiesLegalEntityIdAdministrationsMutationKey() {
  return ['legal_entities', '/legal_entities/{legal_entity_id}/administrations', 'POST'] as const
}

export function getPostLegalEntitiesLegalEntityIdAdministrationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legal_entities>['administrations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legal_entities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legal_entities>['administrations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.legal_entities>['administrations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.legal_entities>['administrations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesLegalEntityIdAdministrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legal_entities(params)
        .administrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesLegalEntityIdAdministrations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legal_entities>['administrations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_entities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.legal_entities>['administrations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.legal_entities>['administrations']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.legal_entities>['administrations']['post']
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
  const mutationDefaults = getPostLegalEntitiesLegalEntityIdAdministrationsMutationOptions<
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

export function getLegalEntitiesLegalEntityIdAdministrationsIdQueryKey(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['administrations']>[0],
) {
  return [
    'legal_entities',
    '/legal_entities/{legal_entity_id}/administrations/{id}',
    params,
    params2,
  ] as const
}

export function getLegalEntitiesLegalEntityIdAdministrationsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['administrations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLegalEntitiesLegalEntityIdAdministrationsIdQueryKey>
  >({
    queryKey: getLegalEntitiesLegalEntityIdAdministrationsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .legal_entities(params)
        .administrations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLegalEntitiesLegalEntityIdAdministrationsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['administrations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalEntitiesLegalEntityIdAdministrationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLegalEntitiesLegalEntityIdAdministrationsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLegalEntitiesLegalEntityIdAdministrationsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['administrations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalEntitiesLegalEntityIdAdministrationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLegalEntitiesLegalEntityIdAdministrationsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteLegalEntitiesLegalEntityIdAdministrationsIdMutationKey() {
  return [
    'legal_entities',
    '/legal_entities/{legal_entity_id}/administrations/{id}',
    'DELETE',
  ] as const
}

export function getDeleteLegalEntitiesLegalEntityIdAdministrationsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['administrations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLegalEntitiesLegalEntityIdAdministrationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legal_entities(params)
        .administrations(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLegalEntitiesLegalEntityIdAdministrationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['administrations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['delete']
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
  const mutationDefaults = getDeleteLegalEntitiesLegalEntityIdAdministrationsIdMutationOptions<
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

export function getPatchLegalEntitiesLegalEntityIdAdministrationsIdMutationKey() {
  return [
    'legal_entities',
    '/legal_entities/{legal_entity_id}/administrations/{id}',
    'PATCH',
  ] as const
}

export function getPatchLegalEntitiesLegalEntityIdAdministrationsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['administrations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLegalEntitiesLegalEntityIdAdministrationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legal_entities(params)
        .administrations(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLegalEntitiesLegalEntityIdAdministrationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['administrations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['patch']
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
  const mutationDefaults = getPatchLegalEntitiesLegalEntityIdAdministrationsIdMutationOptions<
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

export function getPostLegalEntitiesLegalEntityIdPeppolIdentifiersMutationKey() {
  return ['legal_entities', '/legal_entities/{legal_entity_id}/peppol_identifiers', 'POST'] as const
}

export function getPostLegalEntitiesLegalEntityIdPeppolIdentifiersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legal_entities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.legal_entities>['peppol_identifiers']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.legal_entities>['peppol_identifiers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesLegalEntityIdPeppolIdentifiersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legal_entities(params)
        .peppol_identifiers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesLegalEntityIdPeppolIdentifiers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_entities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.legal_entities>['peppol_identifiers']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.legal_entities>['peppol_identifiers']['post']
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
  const mutationDefaults = getPostLegalEntitiesLegalEntityIdPeppolIdentifiersMutationOptions<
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

export function getDeleteLegalEntitiesLegalEntityIdPeppolIdentifiersSuperschemeSchemeIdentifierMutationKey() {
  return [
    'legal_entities',
    '/legal_entities/{legal_entity_id}/peppol_identifiers/{superscheme}/{scheme}/{identifier}',
    'DELETE',
  ] as const
}

export function getDeleteLegalEntitiesLegalEntityIdPeppolIdentifiersSuperschemeSchemeIdentifierMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']>>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['peppol_identifiers']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']>
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']>>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']>>
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']>>
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']>>
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteLegalEntitiesLegalEntityIdPeppolIdentifiersSuperschemeSchemeIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legal_entities(params)
        .peppol_identifiers(params2)(params3)(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLegalEntitiesLegalEntityIdPeppolIdentifiersSuperschemeSchemeIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']>>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['peppol_identifiers']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']>
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']>>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']>
                >
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']>>
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']>>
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
    getDeleteLegalEntitiesLegalEntityIdPeppolIdentifiersSuperschemeSchemeIdentifierMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLegalEntitiesLegalEntityIdReceivedDocumentsMutationKey() {
  return ['legal_entities', '/legal_entities/{legal_entity_id}/received_documents', 'POST'] as const
}

export function getPostLegalEntitiesLegalEntityIdReceivedDocumentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legal_entities>['received_documents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.legal_entities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legal_entities>['received_documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.legal_entities>['received_documents']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.legal_entities>['received_documents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesLegalEntityIdReceivedDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legal_entities(params)
        .received_documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesLegalEntityIdReceivedDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legal_entities>['received_documents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.legal_entities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.legal_entities>['received_documents']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.legal_entities>['received_documents']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.legal_entities>['received_documents']['post']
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
  const mutationDefaults = getPostLegalEntitiesLegalEntityIdReceivedDocumentsMutationOptions<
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

export function getPurchaseInvoicesGuidQueryKey(
  params: Parameters<typeof client.purchase_invoices>[0],
  options?: Parameters<ReturnType<typeof client.purchase_invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['purchase_invoices', '/purchase_invoices/{guid}', params, keyArgs] as const
}

export function getPurchaseInvoicesGuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.purchase_invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_invoices>[0],
  options?: Parameters<ReturnType<typeof client.purchase_invoices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.purchase_invoices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPurchaseInvoicesGuidQueryKey>
  >({
    queryKey: getPurchaseInvoicesGuidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .purchase_invoices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePurchaseInvoicesGuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.purchase_invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_invoices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.purchase_invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPurchaseInvoicesGuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.purchase_invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPurchaseInvoicesGuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePurchaseInvoicesGuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.purchase_invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_invoices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.purchase_invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPurchaseInvoicesGuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.purchase_invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPurchaseInvoicesGuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPurchaseInvoicesGuidPackagingQueryKey(
  params: Parameters<typeof client.purchase_invoices>[0],
  params2: Parameters<ReturnType<typeof client.purchase_invoices>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'purchase_invoices',
    '/purchase_invoices/{guid}/{packaging}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getPurchaseInvoicesGuidPackagingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_invoices>[0],
  params2: Parameters<ReturnType<typeof client.purchase_invoices>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPurchaseInvoicesGuidPackagingQueryKey>
  >({
    queryKey: getPurchaseInvoicesGuidPackagingQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .purchase_invoices(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePurchaseInvoicesGuidPackaging<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_invoices>[0],
  params2: Parameters<ReturnType<typeof client.purchase_invoices>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPurchaseInvoicesGuidPackagingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPurchaseInvoicesGuidPackagingQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePurchaseInvoicesGuidPackaging<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_invoices>[0],
  params2: Parameters<ReturnType<typeof client.purchase_invoices>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPurchaseInvoicesGuidPackagingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPurchaseInvoicesGuidPackagingQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPurchaseInvoicesGuidPackagingPackageVersionQueryKey(
  params: Parameters<typeof client.purchase_invoices>[0],
  params2: Parameters<ReturnType<typeof client.purchase_invoices>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.purchase_invoices>>>[0],
) {
  return [
    'purchase_invoices',
    '/purchase_invoices/{guid}/{packaging}/{package_version}',
    params,
    params2,
    params3,
  ] as const
}

export function getPurchaseInvoicesGuidPackagingPackageVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_invoices>[0],
  params2: Parameters<ReturnType<typeof client.purchase_invoices>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.purchase_invoices>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPurchaseInvoicesGuidPackagingPackageVersionQueryKey>
  >({
    queryKey: getPurchaseInvoicesGuidPackagingPackageVersionQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .purchase_invoices(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePurchaseInvoicesGuidPackagingPackageVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_invoices>[0],
  params2: Parameters<ReturnType<typeof client.purchase_invoices>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.purchase_invoices>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPurchaseInvoicesGuidPackagingPackageVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPurchaseInvoicesGuidPackagingPackageVersionQueryOptions<TData, TError>(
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

export function useSuspensePurchaseInvoicesGuidPackagingPackageVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_invoices>[0],
  params2: Parameters<ReturnType<typeof client.purchase_invoices>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.purchase_invoices>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPurchaseInvoicesGuidPackagingPackageVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPurchaseInvoicesGuidPackagingPackageVersionQueryOptions<TData, TError>(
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

export function getPostReceivedDocumentsMutationKey() {
  return ['received_documents', '/received_documents', 'POST'] as const
}

export function getPostReceivedDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.received_documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.received_documents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.received_documents.post>[0]
      options?: Parameters<typeof client.received_documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReceivedDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.received_documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReceivedDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.received_documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.received_documents.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.received_documents.post>[0]
          options?: Parameters<typeof client.received_documents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReceivedDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReceivedDocumentsGuidFormatQueryKey(
  params: Parameters<typeof client.received_documents>[0],
  params2: Parameters<ReturnType<typeof client.received_documents>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.received_documents>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'received_documents',
    '/received_documents/{guid}/{format}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getReceivedDocumentsGuidFormatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.received_documents>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.received_documents>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.received_documents>[0],
  params2: Parameters<ReturnType<typeof client.received_documents>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.received_documents>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.received_documents>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReceivedDocumentsGuidFormatQueryKey>
  >({
    queryKey: getReceivedDocumentsGuidFormatQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .received_documents(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReceivedDocumentsGuidFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.received_documents>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.received_documents>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.received_documents>[0],
  params2: Parameters<ReturnType<typeof client.received_documents>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.received_documents>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReceivedDocumentsGuidFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.received_documents>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getReceivedDocumentsGuidFormatQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReceivedDocumentsGuidFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.received_documents>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.received_documents>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.received_documents>[0],
  params2: Parameters<ReturnType<typeof client.received_documents>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.received_documents>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReceivedDocumentsGuidFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.received_documents>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getReceivedDocumentsGuidFormatQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWebhookInstancesIndexQueryKey() {
  return ['webhook_instances', '/webhook_instances/'] as const
}

export function getWebhookInstancesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhook_instances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_instances.get>>['error'], null>,
>(options?: Parameters<typeof client.webhook_instances.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhook_instances.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhookInstancesIndexQueryKey>
  >({
    queryKey: getWebhookInstancesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhook_instances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWebhookInstancesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhook_instances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_instances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhook_instances.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhookInstancesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhook_instances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhookInstancesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhookInstancesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhook_instances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_instances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhook_instances.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhookInstancesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhook_instances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhookInstancesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteWebhookInstancesGuidMutationKey() {
  return ['webhook_instances', '/webhook_instances/{guid}', 'DELETE'] as const
}

export function getDeleteWebhookInstancesGuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_instances>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhook_instances>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhook_instances>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhook_instances>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhook_instances>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhookInstancesGuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhook_instances(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhookInstancesGuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_instances>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhook_instances>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhook_instances>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhook_instances>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.webhook_instances>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhookInstancesGuidMutationOptions<TError, TOnMutateResult>(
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
