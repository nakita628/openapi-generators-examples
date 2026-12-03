import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiDataentitiesAddressDocumentsKey() {
  return ['api', '/api/dataentities/Address/documents', 'POST'] as const
}

export function usePostApiDataentitiesAddressDocuments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.dataentities.Address.documents.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.dataentities.Address.documents.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.dataentities.Address.documents.post>[0]
      options: Parameters<typeof client.api.dataentities.Address.documents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiDataentitiesAddressDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.dataentities.Address.documents.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.dataentities.Address.documents.post>[0]
        options: Parameters<typeof client.api.dataentities.Address.documents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.dataentities.Address.documents.post>[0]
            options: Parameters<typeof client.api.dataentities.Address.documents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.dataentities.Address.documents.post(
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

export function getDeleteApiDataentitiesAddressDocumentsIdKey() {
  return ['api', '/api/dataentities/Address/documents/{id}', 'DELETE'] as const
}

export function useDeleteApiDataentitiesAddressDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities.Address.documents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.dataentities.Address.documents>['delete']>[0]
        options: Parameters<
          ReturnType<typeof client.api.dataentities.Address.documents>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiDataentitiesAddressDocumentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.dataentities.Address.documents>['delete']>[0]
        options: Parameters<
          ReturnType<typeof client.api.dataentities.Address.documents>['delete']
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
              ReturnType<typeof client.api.dataentities.Address.documents>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.dataentities.Address.documents>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.dataentities.Address.documents(params).delete(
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

export function getPatchApiDataentitiesAddressDocumentsIdKey() {
  return ['api', '/api/dataentities/Address/documents/{id}', 'PATCH'] as const
}

export function usePatchApiDataentitiesAddressDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities.Address.documents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.dataentities.Address.documents>['patch']>[0]
        options: Parameters<
          ReturnType<typeof client.api.dataentities.Address.documents>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiDataentitiesAddressDocumentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.dataentities.Address.documents>['patch']>[0]
        options: Parameters<
          ReturnType<typeof client.api.dataentities.Address.documents>['patch']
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
              ReturnType<typeof client.api.dataentities.Address.documents>['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.dataentities.Address.documents>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.dataentities.Address.documents(params).patch(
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

export function getPostApiDataentitiesClientDocumentsKey() {
  return ['api', '/api/dataentities/Client/documents', 'POST'] as const
}

export function usePostApiDataentitiesClientDocuments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.dataentities.Client.documents.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.dataentities.Client.documents.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.dataentities.Client.documents.post>[0]
      options: Parameters<typeof client.api.dataentities.Client.documents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiDataentitiesClientDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.dataentities.Client.documents.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.dataentities.Client.documents.post>[0]
        options: Parameters<typeof client.api.dataentities.Client.documents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.dataentities.Client.documents.post>[0]
            options: Parameters<typeof client.api.dataentities.Client.documents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.dataentities.Client.documents.post(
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

export function getDeleteApiDataentitiesClientDocumentsIdKey() {
  return ['api', '/api/dataentities/Client/documents/{id}', 'DELETE'] as const
}

export function useDeleteApiDataentitiesClientDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities.Client.documents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.dataentities.Client.documents>['delete']>[0]
        options: Parameters<
          ReturnType<typeof client.api.dataentities.Client.documents>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiDataentitiesClientDocumentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.dataentities.Client.documents>['delete']>[0]
        options: Parameters<
          ReturnType<typeof client.api.dataentities.Client.documents>['delete']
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
              ReturnType<typeof client.api.dataentities.Client.documents>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.dataentities.Client.documents>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.dataentities.Client.documents(params).delete(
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

export function getPatchApiDataentitiesClientDocumentsIdKey() {
  return ['api', '/api/dataentities/Client/documents/{id}', 'PATCH'] as const
}

export function usePatchApiDataentitiesClientDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities.Client.documents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>[0]
        options: Parameters<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiDataentitiesClientDocumentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>[0]
        options: Parameters<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>[1]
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
              ReturnType<typeof client.api.dataentities.Client.documents>['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.dataentities.Client.documents>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.dataentities.Client.documents(params).patch(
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

export function getPostApiDataentitiesDataEntityNameDocumentsKey() {
  return ['api', '/api/dataentities/{dataEntityName}/documents', 'POST'] as const
}

export function usePostApiDataentitiesDataEntityNameDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiDataentitiesDataEntityNameDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .dataentities(params)
          .documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiDataentitiesDataEntityNameDocumentsKey() {
  return ['api', '/api/dataentities/{dataEntityName}/documents', 'PATCH'] as const
}

export function usePatchApiDataentitiesDataEntityNameDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['patch']>[0]
        options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiDataentitiesDataEntityNameDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['patch']>[0]
        options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['patch']>[0]
            options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .dataentities(params)
          .documents.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiDataentitiesDataEntityNameDocumentsIdKey(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
) {
  return ['api', '/api/dataentities/{dataEntityName}/documents/{id}', params, params2] as const
}

export function useGetApiDataentitiesDataEntityNameDocumentsId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesDataEntityNameDocumentsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .dataentities(params)
          .documents(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDataentitiesDataEntityNameDocumentsId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesDataEntityNameDocumentsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .dataentities(params)
          .documents(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiDataentitiesDataEntityNameDocumentsIdKey() {
  return ['api', '/api/dataentities/{dataEntityName}/documents/{id}', 'PUT'] as const
}

export function usePutApiDataentitiesDataEntityNameDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiDataentitiesDataEntityNameDocumentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']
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
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .dataentities(params)
          .documents(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiDataentitiesDataEntityNameDocumentsIdKey() {
  return ['api', '/api/dataentities/{dataEntityName}/documents/{id}', 'DELETE'] as const
}

export function useDeleteApiDataentitiesDataEntityNameDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiDataentitiesDataEntityNameDocumentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']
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
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .dataentities(params)
          .documents(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiDataentitiesDataEntityNameDocumentsIdKey() {
  return ['api', '/api/dataentities/{dataEntityName}/documents/{id}', 'PATCH'] as const
}

export function usePatchApiDataentitiesDataEntityNameDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiDataentitiesDataEntityNameDocumentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']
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
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .dataentities(params)
          .documents(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiDataentitiesDataEntityNameDocumentsIdClustersKey() {
  return ['api', '/api/dataentities/{dataEntityName}/documents/{id}/clusters', 'POST'] as const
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
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['clusters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['clusters']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['clusters']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiDataentitiesDataEntityNameDocumentsIdClustersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['clusters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['clusters']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['clusters']['post']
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
                ReturnType<typeof client.api.dataentities>['documents']
              >['clusters']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.dataentities>['documents']
              >['clusters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .dataentities(params)
          .documents(params2)
          .clusters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiDataentitiesDataEntityNameDocumentsIdVersionsKey(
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

export function useGetApiDataentitiesDataEntityNameDocumentsIdVersions<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesDataEntityNameDocumentsIdVersionsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .dataentities(params)
          .documents(params2)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDataentitiesDataEntityNameDocumentsIdVersions<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesDataEntityNameDocumentsIdVersionsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .dataentities(params)
          .documents(params2)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdKey(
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

export function useGetApiDataentitiesDataEntityNameDocumentsIdVersionsVersionId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .dataentities(params)
          .documents(params2)
          .versions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDataentitiesDataEntityNameDocumentsIdVersionsVersionId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .dataentities(params)
          .documents(params2)
          .versions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdKey() {
  return [
    'api',
    '/api/dataentities/{dataEntityName}/documents/{id}/versions/{versionId}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .dataentities(params)
          .documents(params2)
          .versions(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiDataentitiesDataEntityNameIndicesKey(
  params: Parameters<typeof client.api.dataentities>[0],
) {
  return ['api', '/api/dataentities/{dataEntityName}/indices', params] as const
}

export function useGetApiDataentitiesDataEntityNameIndices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.dataentities>['indices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesDataEntityNameIndicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.dataentities(params).indices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDataentitiesDataEntityNameIndices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.dataentities>['indices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesDataEntityNameIndicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.dataentities(params).indices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiDataentitiesDataEntityNameIndicesKey() {
  return ['api', '/api/dataentities/{dataEntityName}/indices', 'PUT'] as const
}

export function usePutApiDataentitiesDataEntityNameIndices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.dataentities>['indices']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.dataentities>['indices']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiDataentitiesDataEntityNameIndicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.dataentities>['indices']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.dataentities>['indices']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.dataentities>['indices']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.dataentities>['indices']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .dataentities(params)
          .indices.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiDataentitiesDataEntityNameIndicesIndexNameKey(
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

export function useGetApiDataentitiesDataEntityNameIndicesIndexName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesDataEntityNameIndicesIndexNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .dataentities(params)
          .indices(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDataentitiesDataEntityNameIndicesIndexName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesDataEntityNameIndicesIndexNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .dataentities(params)
          .indices(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiDataentitiesDataEntityNameIndicesIndexNameKey() {
  return ['api', '/api/dataentities/{dataEntityName}/indices/{index_name}', 'DELETE'] as const
}

export function useDeleteApiDataentitiesDataEntityNameIndicesIndexName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['indices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiDataentitiesDataEntityNameIndicesIndexNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']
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
              ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .dataentities(params)
          .indices(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiDataentitiesDataEntityNameSchemasKey(
  params: Parameters<typeof client.api.dataentities>[0],
) {
  return ['api', '/api/dataentities/{dataEntityName}/schemas', params] as const
}

export function useGetApiDataentitiesDataEntityNameSchemas<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.dataentities>['schemas']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesDataEntityNameSchemasKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.dataentities(params).schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDataentitiesDataEntityNameSchemas<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.dataentities>['schemas']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesDataEntityNameSchemasKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.dataentities(params).schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiDataentitiesDataEntityNameSchemasSchemaNameKey(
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

export function useGetApiDataentitiesDataEntityNameSchemasSchemaName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesDataEntityNameSchemasSchemaNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .dataentities(params)
          .schemas(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDataentitiesDataEntityNameSchemasSchemaName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesDataEntityNameSchemasSchemaNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .dataentities(params)
          .schemas(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiDataentitiesDataEntityNameSchemasSchemaNameKey() {
  return ['api', '/api/dataentities/{dataEntityName}/schemas/{schemaName}', 'PUT'] as const
}

export function usePutApiDataentitiesDataEntityNameSchemasSchemaName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['schemas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiDataentitiesDataEntityNameSchemasSchemaNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']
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
              ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .dataentities(params)
          .schemas(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiDataentitiesDataEntityNameSchemasSchemaNameKey() {
  return ['api', '/api/dataentities/{dataEntityName}/schemas/{schemaName}', 'DELETE'] as const
}

export function useDeleteApiDataentitiesDataEntityNameSchemasSchemaName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['schemas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiDataentitiesDataEntityNameSchemasSchemaNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']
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
              ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .dataentities(params)
          .schemas(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiDataentitiesDataEntityNameScrollKey(
  params: Parameters<typeof client.api.dataentities>[0],
  options: Parameters<ReturnType<typeof client.api.dataentities>['scroll']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/dataentities/{dataEntityName}/scroll', params, keyArgs] as const
}

export function useGetApiDataentitiesDataEntityNameScroll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.dataentities>['scroll']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesDataEntityNameScrollKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.dataentities(params).scroll.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDataentitiesDataEntityNameScroll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.dataentities>['scroll']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesDataEntityNameScrollKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.dataentities(params).scroll.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiDataentitiesDataEntityNameSearchKey(
  params: Parameters<typeof client.api.dataentities>[0],
  options: Parameters<ReturnType<typeof client.api.dataentities>['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/dataentities/{dataEntityName}/search', params, keyArgs] as const
}

export function useGetApiDataentitiesDataEntityNameSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.dataentities>['search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesDataEntityNameSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.dataentities(params).search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDataentitiesDataEntityNameSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.dataentities>['search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesDataEntityNameSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.dataentities(params).search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
