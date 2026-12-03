import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostBusinessLinesKey() {
  return ['businessLines', '/businessLines', 'POST'] as const
}

export function usePostBusinessLines<
  TError = Exclude<Awaited<ReturnType<typeof client.businessLines.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.businessLines.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.businessLines.post>[0]
      options?: Parameters<typeof client.businessLines.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBusinessLinesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.businessLines.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.businessLines.post>[0]
        options?: Parameters<typeof client.businessLines.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.businessLines.post>[0]
            options?: Parameters<typeof client.businessLines.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.businessLines.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBusinessLinesIdKey(params: Parameters<typeof client.businessLines>[0]) {
  return ['businessLines', '/businessLines/{id}', params] as const
}

export function useGetBusinessLinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businessLines>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.businessLines>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessLinesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businessLines(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessLinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businessLines>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.businessLines>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessLinesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businessLines(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBusinessLinesIdKey() {
  return ['businessLines', '/businessLines/{id}', 'DELETE'] as const
}

export function useDeleteBusinessLinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businessLines>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businessLines>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.businessLines>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.businessLines>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBusinessLinesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businessLines>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.businessLines>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.businessLines>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.businessLines>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.businessLines>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.businessLines(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBusinessLinesIdKey() {
  return ['businessLines', '/businessLines/{id}', 'PATCH'] as const
}

export function usePatchBusinessLinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businessLines>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businessLines>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businessLines>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.businessLines>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBusinessLinesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businessLines>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businessLines>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.businessLines>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.businessLines>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.businessLines>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.businessLines(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsKey() {
  return ['documents', '/documents', 'POST'] as const
}

export function usePostDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.documents.post>[0]
      options?: Parameters<typeof client.documents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.documents.post>[0]
        options?: Parameters<typeof client.documents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.documents.post>[0]
            options?: Parameters<typeof client.documents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDocumentsIdKey(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents/{id}', params, keyArgs] as const
}

export function useGetDocumentsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDocumentsIdKey() {
  return ['documents', '/documents/{id}', 'DELETE'] as const
}

export function useDeleteDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDocumentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.documents(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDocumentsIdKey() {
  return ['documents', '/documents/{id}', 'PATCH'] as const
}

export function usePatchDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.documents>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.documents>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDocumentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.documents>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.documents>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.documents>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.documents(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLegalEntitiesKey() {
  return ['legalEntities', '/legalEntities', 'POST'] as const
}

export function usePostLegalEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.legalEntities.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.legalEntities.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.legalEntities.post>[0]
      options?: Parameters<typeof client.legalEntities.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.legalEntities.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.legalEntities.post>[0]
        options?: Parameters<typeof client.legalEntities.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.legalEntities.post>[0]
            options?: Parameters<typeof client.legalEntities.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.legalEntities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLegalEntitiesIdKey(params: Parameters<typeof client.legalEntities>[0]) {
  return ['legalEntities', '/legalEntities/{id}', params] as const
}

export function useGetLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.legalEntities>['get']>[0]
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
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.legalEntities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.legalEntities>['get']>[0]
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
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.legalEntities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchLegalEntitiesIdKey() {
  return ['legalEntities', '/legalEntities/{id}', 'PATCH'] as const
}

export function usePatchLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.legalEntities>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.legalEntities>['patch']>[1]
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
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.legalEntities>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.legalEntities>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.legalEntities>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.legalEntities>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.legalEntities(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceKey(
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

export function useGetLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereference<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legalEntities(params)
          .acceptedTermsOfServiceDocument(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereference<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legalEntities(params)
          .acceptedTermsOfServiceDocument(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLegalEntitiesIdBusinessLinesKey(
  params: Parameters<typeof client.legalEntities>[0],
) {
  return ['legalEntities', '/legalEntities/{id}/businessLines', params] as const
}

export function useGetLegalEntitiesIdBusinessLines<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.legalEntities>['businessLines']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalEntitiesIdBusinessLinesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.legalEntities(params).businessLines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalEntitiesIdBusinessLines<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.legalEntities>['businessLines']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalEntitiesIdBusinessLinesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.legalEntities(params).businessLines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLegalEntitiesIdCheckTaxElectronicDeliveryConsentKey() {
  return ['legalEntities', '/legalEntities/{id}/checkTaxElectronicDeliveryConsent', 'POST'] as const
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
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalEntitiesIdCheckTaxElectronicDeliveryConsentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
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
              ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legalEntities(params)
          .checkTaxElectronicDeliveryConsent.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLegalEntitiesIdCheckVerificationErrorsKey() {
  return ['legalEntities', '/legalEntities/{id}/checkVerificationErrors', 'POST'] as const
}

export function usePostLegalEntitiesIdCheckVerificationErrors<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalEntitiesIdCheckVerificationErrorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']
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
              ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legalEntities(params)
          .checkVerificationErrors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLegalEntitiesIdConfirmDataReviewKey() {
  return ['legalEntities', '/legalEntities/{id}/confirmDataReview', 'POST'] as const
}

export function usePostLegalEntitiesIdConfirmDataReview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['confirmDataReview']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['confirmDataReview']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.legalEntities>['confirmDataReview']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.legalEntities>['confirmDataReview']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalEntitiesIdConfirmDataReviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['confirmDataReview']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.legalEntities>['confirmDataReview']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.legalEntities>['confirmDataReview']['post']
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
              ReturnType<typeof client.legalEntities>['confirmDataReview']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.legalEntities>['confirmDataReview']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legalEntities(params)
          .confirmDataReview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLegalEntitiesIdOnboardingLinksKey() {
  return ['legalEntities', '/legalEntities/{id}/onboardingLinks', 'POST'] as const
}

export function usePostLegalEntitiesIdOnboardingLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalEntitiesIdOnboardingLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.legalEntities>['onboardingLinks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legalEntities(params)
          .onboardingLinks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLegalEntitiesIdPciQuestionnairesKey(
  params: Parameters<typeof client.legalEntities>[0],
) {
  return ['legalEntities', '/legalEntities/{id}/pciQuestionnaires', params] as const
}

export function useGetLegalEntitiesIdPciQuestionnaires<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalEntitiesIdPciQuestionnairesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legalEntities(params)
          .pciQuestionnaires.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalEntitiesIdPciQuestionnaires<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalEntitiesIdPciQuestionnairesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legalEntities(params)
          .pciQuestionnaires.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesKey() {
  return [
    'legalEntities',
    '/legalEntities/{id}/pciQuestionnaires/generatePciTemplates',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                typeof client.legalEntities
              >['pciQuestionnaires']['generatePciTemplates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.legalEntities
              >['pciQuestionnaires']['generatePciTemplates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legalEntities(params)
          .pciQuestionnaires.generatePciTemplates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLegalEntitiesIdPciQuestionnairesSignPciTemplatesKey() {
  return [
    'legalEntities',
    '/legalEntities/{id}/pciQuestionnaires/signPciTemplates',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signPciTemplates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signPciTemplates']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signPciTemplates']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalEntitiesIdPciQuestionnairesSignPciTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signPciTemplates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signPciTemplates']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signPciTemplates']['post']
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
                typeof client.legalEntities
              >['pciQuestionnaires']['signPciTemplates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.legalEntities
              >['pciQuestionnaires']['signPciTemplates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legalEntities(params)
          .pciQuestionnaires.signPciTemplates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLegalEntitiesIdPciQuestionnairesSigningRequiredKey() {
  return ['legalEntities', '/legalEntities/{id}/pciQuestionnaires/signingRequired', 'POST'] as const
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
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signingRequired']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signingRequired']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signingRequired']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalEntitiesIdPciQuestionnairesSigningRequiredKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signingRequired']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signingRequired']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signingRequired']['post']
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
                typeof client.legalEntities
              >['pciQuestionnaires']['signingRequired']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.legalEntities
              >['pciQuestionnaires']['signingRequired']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legalEntities(params)
          .pciQuestionnaires.signingRequired.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLegalEntitiesIdPciQuestionnairesPciidKey(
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

export function useGetLegalEntitiesIdPciQuestionnairesPciid<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalEntitiesIdPciQuestionnairesPciidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legalEntities(params)
          .pciQuestionnaires(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalEntitiesIdPciQuestionnairesPciid<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalEntitiesIdPciQuestionnairesPciidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legalEntities(params)
          .pciQuestionnaires(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLegalEntitiesIdSetTaxElectronicDeliveryConsentKey() {
  return ['legalEntities', '/legalEntities/{id}/setTaxElectronicDeliveryConsent', 'POST'] as const
}

export function usePostLegalEntitiesIdSetTaxElectronicDeliveryConsent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalEntitiesIdSetTaxElectronicDeliveryConsentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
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
              ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legalEntities(params)
          .setTaxElectronicDeliveryConsent.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLegalEntitiesIdTermsOfServiceKey() {
  return ['legalEntities', '/legalEntities/{id}/termsOfService', 'POST'] as const
}

export function usePostLegalEntitiesIdTermsOfService<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.legalEntities>['termsOfService']['post']>[0]
        options?: Parameters<ReturnType<typeof client.legalEntities>['termsOfService']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalEntitiesIdTermsOfServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.legalEntities>['termsOfService']['post']>[0]
        options?: Parameters<ReturnType<typeof client.legalEntities>['termsOfService']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.legalEntities>['termsOfService']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.legalEntities>['termsOfService']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legalEntities(params)
          .termsOfService.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidKey() {
  return [
    'legalEntities',
    '/legalEntities/{id}/termsOfService/{termsofservicedocumentid}',
    'PATCH',
  ] as const
}

export function usePatchLegalEntitiesIdTermsOfServiceTermsofservicedocumentid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  params2: Parameters<ReturnType<typeof client.legalEntities>['termsOfService']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']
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
              ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legalEntities(params)
          .termsOfService(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLegalEntitiesIdTermsOfServiceAcceptanceInfosKey(
  params: Parameters<typeof client.legalEntities>[0],
) {
  return ['legalEntities', '/legalEntities/{id}/termsOfServiceAcceptanceInfos', params] as const
}

export function useGetLegalEntitiesIdTermsOfServiceAcceptanceInfos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalEntitiesIdTermsOfServiceAcceptanceInfosKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legalEntities(params)
          .termsOfServiceAcceptanceInfos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalEntitiesIdTermsOfServiceAcceptanceInfos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalEntitiesIdTermsOfServiceAcceptanceInfosKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legalEntities(params)
          .termsOfServiceAcceptanceInfos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLegalEntitiesIdTermsOfServiceStatusKey(
  params: Parameters<typeof client.legalEntities>[0],
) {
  return ['legalEntities', '/legalEntities/{id}/termsOfServiceStatus', params] as const
}

export function useGetLegalEntitiesIdTermsOfServiceStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalEntitiesIdTermsOfServiceStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legalEntities(params)
          .termsOfServiceStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalEntitiesIdTermsOfServiceStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalEntitiesIdTermsOfServiceStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .legalEntities(params)
          .termsOfServiceStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThemesKey() {
  return ['themes', '/themes'] as const
}

export function useGetThemes<
  TError = Exclude<Awaited<ReturnType<typeof client.themes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.themes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.themes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetThemesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.themes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.themes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThemes<
  TError = Exclude<Awaited<ReturnType<typeof client.themes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.themes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.themes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetThemesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.themes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.themes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThemesIdKey(params: Parameters<typeof client.themes>[0]) {
  return ['themes', '/themes/{id}', params] as const
}

export function useGetThemesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.themes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.themes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetThemesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.themes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThemesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.themes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.themes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetThemesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.themes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTransferInstrumentsKey() {
  return ['transferInstruments', '/transferInstruments', 'POST'] as const
}

export function usePostTransferInstruments<
  TError = Exclude<Awaited<ReturnType<typeof client.transferInstruments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transferInstruments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transferInstruments.post>[0]
      options?: Parameters<typeof client.transferInstruments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransferInstrumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transferInstruments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transferInstruments.post>[0]
        options?: Parameters<typeof client.transferInstruments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transferInstruments.post>[0]
            options?: Parameters<typeof client.transferInstruments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transferInstruments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTransferInstrumentsIdKey(
  params: Parameters<typeof client.transferInstruments>[0],
) {
  return ['transferInstruments', '/transferInstruments/{id}', params] as const
}

export function useGetTransferInstrumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transferInstruments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.transferInstruments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransferInstrumentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transferInstruments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransferInstrumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transferInstruments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.transferInstruments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransferInstrumentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transferInstruments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTransferInstrumentsIdKey() {
  return ['transferInstruments', '/transferInstruments/{id}', 'DELETE'] as const
}

export function useDeleteTransferInstrumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transferInstruments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.transferInstruments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.transferInstruments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTransferInstrumentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.transferInstruments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.transferInstruments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.transferInstruments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.transferInstruments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .transferInstruments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTransferInstrumentsIdKey() {
  return ['transferInstruments', '/transferInstruments/{id}', 'PATCH'] as const
}

export function usePatchTransferInstrumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transferInstruments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.transferInstruments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.transferInstruments>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTransferInstrumentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.transferInstruments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.transferInstruments>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.transferInstruments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.transferInstruments>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .transferInstruments(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLegalEntitiesIdRequestPeriodicReviewKey() {
  return ['legalEntities', '/legalEntities/{id}/requestPeriodicReview', 'POST'] as const
}

export function usePostLegalEntitiesIdRequestPeriodicReview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.legalEntities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalEntitiesIdRequestPeriodicReviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']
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
              ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .legalEntities(params)
          .requestPeriodicReview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
