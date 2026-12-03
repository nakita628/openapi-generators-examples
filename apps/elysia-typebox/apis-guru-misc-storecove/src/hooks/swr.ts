import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostDiscoveryExistsKey() {
  return ['discovery', '/discovery/exists', 'POST'] as const
}

export function usePostDiscoveryExists<
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.exists.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.discovery.exists.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.discovery.exists.post>[0]
      options?: Parameters<typeof client.discovery.exists.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDiscoveryExistsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.discovery.exists.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.discovery.exists.post>[0]
        options?: Parameters<typeof client.discovery.exists.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.discovery.exists.post>[0]
            options?: Parameters<typeof client.discovery.exists.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.discovery.exists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDiscoveryIdentifiersKey() {
  return ['discovery', '/discovery/identifiers'] as const
}

export function useGetDiscoveryIdentifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.identifiers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.discovery.identifiers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.discovery.identifiers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDiscoveryIdentifiersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.discovery.identifiers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.discovery.identifiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDiscoveryIdentifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.identifiers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.discovery.identifiers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.discovery.identifiers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDiscoveryIdentifiersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.discovery.identifiers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.discovery.identifiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDiscoveryReceivesKey() {
  return ['discovery', '/discovery/receives', 'POST'] as const
}

export function usePostDiscoveryReceives<
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.receives.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.discovery.receives.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.discovery.receives.post>[0]
      options?: Parameters<typeof client.discovery.receives.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDiscoveryReceivesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.discovery.receives.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.discovery.receives.post>[0]
        options?: Parameters<typeof client.discovery.receives.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.discovery.receives.post>[0]
            options?: Parameters<typeof client.discovery.receives.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.discovery.receives.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentSubmissionsKey() {
  return ['document_submissions', '/document_submissions', 'POST'] as const
}

export function usePostDocumentSubmissions<
  TError = Exclude<Awaited<ReturnType<typeof client.document_submissions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.document_submissions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.document_submissions.post>[0]
      options?: Parameters<typeof client.document_submissions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentSubmissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.document_submissions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.document_submissions.post>[0]
        options?: Parameters<typeof client.document_submissions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.document_submissions.post>[0]
            options?: Parameters<typeof client.document_submissions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.document_submissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDocumentSubmissionsGuidEvidenceEvidenceTypeKey(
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

export function useGetDocumentSubmissionsGuidEvidenceEvidenceType<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.document_submissions>['evidence']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.document_submissions>['evidence']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentSubmissionsGuidEvidenceEvidenceTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.document_submissions>['evidence']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .document_submissions(params)
          .evidence(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentSubmissionsGuidEvidenceEvidenceType<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.document_submissions>['evidence']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.document_submissions>['evidence']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentSubmissionsGuidEvidenceEvidenceTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.document_submissions>['evidence']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .document_submissions(params)
          .evidence(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInvoiceSubmissionsKey() {
  return ['invoice_submissions', '/invoice_submissions', 'POST'] as const
}

export function usePostInvoiceSubmissions<
  TError = Exclude<Awaited<ReturnType<typeof client.invoice_submissions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.invoice_submissions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invoice_submissions.post>[0]
      options?: Parameters<typeof client.invoice_submissions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvoiceSubmissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.invoice_submissions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invoice_submissions.post>[0]
        options?: Parameters<typeof client.invoice_submissions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invoice_submissions.post>[0]
            options?: Parameters<typeof client.invoice_submissions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.invoice_submissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvoiceSubmissionsPreflightKey() {
  return ['invoice_submissions', '/invoice_submissions/preflight', 'POST'] as const
}

export function usePostInvoiceSubmissionsPreflight<
  TError = Exclude<
    Awaited<ReturnType<typeof client.invoice_submissions.preflight.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.invoice_submissions.preflight.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invoice_submissions.preflight.post>[0]
      options?: Parameters<typeof client.invoice_submissions.preflight.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvoiceSubmissionsPreflightKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.invoice_submissions.preflight.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invoice_submissions.preflight.post>[0]
        options?: Parameters<typeof client.invoice_submissions.preflight.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invoice_submissions.preflight.post>[0]
            options?: Parameters<typeof client.invoice_submissions.preflight.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.invoice_submissions.preflight.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInvoiceSubmissionsGuidEvidenceKey(
  params: Parameters<typeof client.invoice_submissions>[0],
) {
  return ['invoice_submissions', '/invoice_submissions/{guid}/evidence', params] as const
}

export function useGetInvoiceSubmissionsGuidEvidence<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoice_submissions>['evidence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invoice_submissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoice_submissions>['evidence']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.invoice_submissions>['evidence']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoiceSubmissionsGuidEvidenceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoice_submissions>['evidence']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.invoice_submissions(params).evidence.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInvoiceSubmissionsGuidEvidence<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoice_submissions>['evidence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invoice_submissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoice_submissions>['evidence']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.invoice_submissions>['evidence']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoiceSubmissionsGuidEvidenceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoice_submissions>['evidence']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.invoice_submissions(params).evidence.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLegalEntitiesKey() {
  return ['legal_entities', '/legal_entities', 'POST'] as const
}

export function usePostLegalEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.legal_entities.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.legal_entities.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.legal_entities.post>[0]
      options?: Parameters<typeof client.legal_entities.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.legal_entities.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.legal_entities.post>[0]
        options?: Parameters<typeof client.legal_entities.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.legal_entities.post>[0]
            options?: Parameters<typeof client.legal_entities.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.legal_entities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLegalEntitiesIdKey(params: Parameters<typeof client.legal_entities>[0]) {
  return ['legal_entities', '/legal_entities/{id}', params] as const
}

export function useGetLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_entities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.legal_entities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalEntitiesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_entities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.legal_entities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_entities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.legal_entities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalEntitiesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_entities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.legal_entities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteLegalEntitiesIdKey() {
  return ['legal_entities', '/legal_entities/{id}', 'DELETE'] as const
}

export function useDeleteLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_entities>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_entities>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.legal_entities>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.legal_entities>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLegalEntitiesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_entities>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.legal_entities>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.legal_entities>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.legal_entities>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.legal_entities>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.legal_entities(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchLegalEntitiesIdKey() {
  return ['legal_entities', '/legal_entities/{id}', 'PATCH'] as const
}

export function usePatchLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legal_entities>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_entities>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.legal_entities>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.legal_entities>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchLegalEntitiesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_entities>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.legal_entities>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.legal_entities>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.legal_entities>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.legal_entities>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.legal_entities(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersKey() {
  return [
    'legal_entities',
    '/legal_entities/{legal_entity_id}/additional_tax_identifiers',
    'POST',
  ] as const
}

export function usePostLegalEntitiesLegalEntityIdAdditionalTaxIdentifiers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.legal_entities>['additional_tax_identifiers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.legal_entities>['additional_tax_identifiers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.legal_entities>['additional_tax_identifiers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.legal_entities>['additional_tax_identifiers']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.legal_entities>['additional_tax_identifiers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.legal_entities>['additional_tax_identifiers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legal_entities(params)
          .additional_tax_identifiers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdKey(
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

export function useGetLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legal_entities(params)
          .additional_tax_identifiers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legal_entities(params)
          .additional_tax_identifiers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdKey() {
  return [
    'legal_entities',
    '/legal_entities/{legal_entity_id}/additional_tax_identifiers/{id}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .legal_entities(params)
          .additional_tax_identifiers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdKey() {
  return [
    'legal_entities',
    '/legal_entities/{legal_entity_id}/additional_tax_identifiers/{id}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['additional_tax_identifiers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .legal_entities(params)
          .additional_tax_identifiers(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLegalEntitiesLegalEntityIdAdministrationsKey() {
  return ['legal_entities', '/legal_entities/{legal_entity_id}/administrations', 'POST'] as const
}

export function usePostLegalEntitiesLegalEntityIdAdministrations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legal_entities>['administrations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_entities>['administrations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.legal_entities>['administrations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.legal_entities>['administrations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalEntitiesLegalEntityIdAdministrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_entities>['administrations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.legal_entities>['administrations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.legal_entities>['administrations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.legal_entities>['administrations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.legal_entities>['administrations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legal_entities(params)
          .administrations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLegalEntitiesLegalEntityIdAdministrationsIdKey(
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

export function useGetLegalEntitiesLegalEntityIdAdministrationsId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalEntitiesLegalEntityIdAdministrationsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legal_entities(params)
          .administrations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalEntitiesLegalEntityIdAdministrationsId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalEntitiesLegalEntityIdAdministrationsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legal_entities(params)
          .administrations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteLegalEntitiesLegalEntityIdAdministrationsIdKey() {
  return [
    'legal_entities',
    '/legal_entities/{legal_entity_id}/administrations/{id}',
    'DELETE',
  ] as const
}

export function useDeleteLegalEntitiesLegalEntityIdAdministrationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['administrations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLegalEntitiesLegalEntityIdAdministrationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legal_entities(params)
          .administrations(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchLegalEntitiesLegalEntityIdAdministrationsIdKey() {
  return [
    'legal_entities',
    '/legal_entities/{legal_entity_id}/administrations/{id}',
    'PATCH',
  ] as const
}

export function usePatchLegalEntitiesLegalEntityIdAdministrationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  params2: Parameters<ReturnType<typeof client.legal_entities>['administrations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchLegalEntitiesLegalEntityIdAdministrationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.legal_entities>['administrations']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legal_entities(params)
          .administrations(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLegalEntitiesLegalEntityIdPeppolIdentifiersKey() {
  return ['legal_entities', '/legal_entities/{legal_entity_id}/peppol_identifiers', 'POST'] as const
}

export function usePostLegalEntitiesLegalEntityIdPeppolIdentifiers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.legal_entities>['peppol_identifiers']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.legal_entities>['peppol_identifiers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalEntitiesLegalEntityIdPeppolIdentifiersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.legal_entities>['peppol_identifiers']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.legal_entities>['peppol_identifiers']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.legal_entities>['peppol_identifiers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.legal_entities>['peppol_identifiers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legal_entities(params)
          .peppol_identifiers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLegalEntitiesLegalEntityIdPeppolIdentifiersSuperschemeSchemeIdentifierKey() {
  return [
    'legal_entities',
    '/legal_entities/{legal_entity_id}/peppol_identifiers/{superscheme}/{scheme}/{identifier}',
    'DELETE',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteLegalEntitiesLegalEntityIdPeppolIdentifiersSuperschemeSchemeIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']>
                >
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.legal_entities>['peppol_identifiers']>
                >
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legal_entities(params)
          .peppol_identifiers(params2)(params3)(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLegalEntitiesLegalEntityIdReceivedDocumentsKey() {
  return ['legal_entities', '/legal_entities/{legal_entity_id}/received_documents', 'POST'] as const
}

export function usePostLegalEntitiesLegalEntityIdReceivedDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legal_entities>['received_documents']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legal_entities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_entities>['received_documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.legal_entities>['received_documents']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.legal_entities>['received_documents']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalEntitiesLegalEntityIdReceivedDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legal_entities>['received_documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.legal_entities>['received_documents']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.legal_entities>['received_documents']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.legal_entities>['received_documents']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.legal_entities>['received_documents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legal_entities(params)
          .received_documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPurchaseInvoicesGuidKey(
  params: Parameters<typeof client.purchase_invoices>[0],
  options?: Parameters<ReturnType<typeof client.purchase_invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['purchase_invoices', '/purchase_invoices/{guid}', params, keyArgs] as const
}

export function useGetPurchaseInvoicesGuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.purchase_invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.purchase_invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseInvoicesGuidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.purchase_invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.purchase_invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPurchaseInvoicesGuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.purchase_invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.purchase_invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseInvoicesGuidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.purchase_invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.purchase_invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPurchaseInvoicesGuidPackagingKey(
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

export function useGetPurchaseInvoicesGuidPackaging<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_invoices>[0],
  params2: Parameters<ReturnType<typeof client.purchase_invoices>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseInvoicesGuidPackagingKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.purchase_invoices(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPurchaseInvoicesGuidPackaging<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_invoices>[0],
  params2: Parameters<ReturnType<typeof client.purchase_invoices>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseInvoicesGuidPackagingKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.purchase_invoices(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPurchaseInvoicesGuidPackagingPackageVersionKey(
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

export function useGetPurchaseInvoicesGuidPackagingPackageVersion<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseInvoicesGuidPackagingPackageVersionKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .purchase_invoices(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPurchaseInvoicesGuidPackagingPackageVersion<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseInvoicesGuidPackagingPackageVersionKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.purchase_invoices>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .purchase_invoices(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostReceivedDocumentsKey() {
  return ['received_documents', '/received_documents', 'POST'] as const
}

export function usePostReceivedDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.received_documents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.received_documents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.received_documents.post>[0]
      options?: Parameters<typeof client.received_documents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReceivedDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.received_documents.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.received_documents.post>[0]
        options?: Parameters<typeof client.received_documents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.received_documents.post>[0]
            options?: Parameters<typeof client.received_documents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.received_documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReceivedDocumentsGuidFormatKey(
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

export function useGetReceivedDocumentsGuidFormat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.received_documents>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.received_documents>[0],
  params2: Parameters<ReturnType<typeof client.received_documents>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.received_documents>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.received_documents>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReceivedDocumentsGuidFormatKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.received_documents>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.received_documents(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReceivedDocumentsGuidFormat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.received_documents>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.received_documents>[0],
  params2: Parameters<ReturnType<typeof client.received_documents>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.received_documents>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.received_documents>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReceivedDocumentsGuidFormatKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.received_documents>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.received_documents(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhookInstancesIndexKey() {
  return ['webhook_instances', '/webhook_instances/'] as const
}

export function useGetWebhookInstancesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_instances.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhook_instances.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhook_instances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookInstancesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.webhook_instances.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook_instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhookInstancesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_instances.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhook_instances.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhook_instances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookInstancesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.webhook_instances.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook_instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWebhookInstancesGuidKey() {
  return ['webhook_instances', '/webhook_instances/{guid}', 'DELETE'] as const
}

export function useDeleteWebhookInstancesGuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_instances>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook_instances>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook_instances>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhook_instances>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhook_instances>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhookInstancesGuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook_instances>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhook_instances>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhook_instances>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhook_instances>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhook_instances>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhook_instances(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
