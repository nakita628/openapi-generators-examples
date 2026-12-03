import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiDataentitiesKey() {
  return ['api', '/api/dataentities'] as const
}

export function useGetApiDataentities<
  TError = Exclude<Awaited<ReturnType<typeof client.api.dataentities.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.dataentities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.dataentities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiDataentitiesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.dataentities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.dataentities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDataentities<
  TError = Exclude<Awaited<ReturnType<typeof client.api.dataentities.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.dataentities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.dataentities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiDataentitiesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.dataentities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.dataentities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiDataentitiesAcronymKey(
  params: Parameters<typeof client.api.dataentities>[0],
) {
  return ['api', '/api/dataentities/{acronym}', params] as const
}

export function useGetApiDataentitiesAcronym<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.dataentities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesAcronymKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.dataentities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDataentitiesAcronym<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.dataentities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesAcronymKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.dataentities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiDataentitiesAcronymDocumentsKey() {
  return ['api', '/api/dataentities/{acronym}/documents', 'PUT'] as const
}

export function usePutApiDataentitiesAcronymDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.dataentities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['put']>[0]
        options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiDataentitiesAcronymDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['put']>[0]
        options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['put']>[0]
            options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .dataentities(params)
          .documents.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiDataentitiesAcronymDocumentsKey() {
  return ['api', '/api/dataentities/{acronym}/documents', 'POST'] as const
}

export function usePostApiDataentitiesAcronymDocuments<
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
  const swrKey = customKey ?? getPostApiDataentitiesAcronymDocumentsKey()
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

export function getPatchApiDataentitiesAcronymDocumentsKey() {
  return ['api', '/api/dataentities/{acronym}/documents', 'PATCH'] as const
}

export function usePatchApiDataentitiesAcronymDocuments<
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
  const swrKey = customKey ?? getPatchApiDataentitiesAcronymDocumentsKey()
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

export function getGetApiDataentitiesAcronymDocumentsIdKey(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
) {
  return ['api', '/api/dataentities/{acronym}/documents/{id}', params, params2] as const
}

export function useGetApiDataentitiesAcronymDocumentsId<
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
        ? getGetApiDataentitiesAcronymDocumentsIdKey(params, params2)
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

export function useImmutableGetApiDataentitiesAcronymDocumentsId<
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
        ? getGetApiDataentitiesAcronymDocumentsIdKey(params, params2)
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

export function getPutApiDataentitiesAcronymDocumentsIdKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}', 'PUT'] as const
}

export function usePutApiDataentitiesAcronymDocumentsId<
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
  const swrKey = customKey ?? getPutApiDataentitiesAcronymDocumentsIdKey()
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

export function getDeleteApiDataentitiesAcronymDocumentsIdKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}', 'DELETE'] as const
}

export function useDeleteApiDataentitiesAcronymDocumentsId<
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
  const swrKey = customKey ?? getDeleteApiDataentitiesAcronymDocumentsIdKey()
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

export function getPatchApiDataentitiesAcronymDocumentsIdKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}', 'PATCH'] as const
}

export function usePatchApiDataentitiesAcronymDocumentsId<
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
  const swrKey = customKey ?? getPatchApiDataentitiesAcronymDocumentsIdKey()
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

export function getPostApiDataentitiesAcronymDocumentsIdClustersKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/clusters', 'POST'] as const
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
  const swrKey = customKey ?? getPostApiDataentitiesAcronymDocumentsIdClustersKey()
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

export function getPutApiDataentitiesAcronymDocumentsIdScoreKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/score', 'PUT'] as const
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
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiDataentitiesAcronymDocumentsIdScoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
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
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .dataentities(params)
          .documents(params2)
          .score.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiDataentitiesAcronymDocumentsIdScoreFieldNameKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/score/{field-name}', 'PUT'] as const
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
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiDataentitiesAcronymDocumentsIdScoreFieldNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .dataentities(params)
          .documents(params2)
          .score(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiDataentitiesAcronymDocumentsIdScoreFieldNameKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/score/{field-name}', 'DELETE'] as const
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
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiDataentitiesAcronymDocumentsIdScoreFieldNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .dataentities(params)
          .documents(params2)
          .score(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiDataentitiesAcronymDocumentsIdVersionsKey(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
) {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/versions', params, params2] as const
}

export function useGetApiDataentitiesAcronymDocumentsIdVersions<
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
        ? getGetApiDataentitiesAcronymDocumentsIdVersionsKey(params, params2)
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

export function useImmutableGetApiDataentitiesAcronymDocumentsIdVersions<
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
        ? getGetApiDataentitiesAcronymDocumentsIdVersionsKey(params, params2)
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

export function getGetApiDataentitiesAcronymDocumentsIdVersionsVersionIdKey(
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

export function useGetApiDataentitiesAcronymDocumentsIdVersionsVersionId<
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
        ? getGetApiDataentitiesAcronymDocumentsIdVersionsVersionIdKey(params, params2, params3)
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

export function useImmutableGetApiDataentitiesAcronymDocumentsIdVersionsVersionId<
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
        ? getGetApiDataentitiesAcronymDocumentsIdVersionsVersionIdKey(params, params2, params3)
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

export function getPutApiDataentitiesAcronymDocumentsIdVersionsVersionIdKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/versions/{versionId}', 'PUT'] as const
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
  const swrKey = customKey ?? getPutApiDataentitiesAcronymDocumentsIdVersionsVersionIdKey()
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

export function getPostApiDataentitiesAcronymDocumentsIdFieldAttachmentsKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/{field}/attachments', 'POST'] as const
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
>(
  params: Parameters<typeof client.api.dataentities>[0],
  params2: Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiDataentitiesAcronymDocumentsIdFieldAttachmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
              >['attachments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
              >['attachments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .dataentities(params)
          .documents(params2)(params3)
          .attachments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameKey(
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

export function useGetApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileName<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
        >['attachments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
              >['attachments']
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
          .documents(params2)(params3)
          .attachments(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileName<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
        >['attachments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
              >['attachments']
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
          .documents(params2)(params3)
          .attachments(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiDataentitiesAcronymScrollKey(
  params: Parameters<typeof client.api.dataentities>[0],
) {
  return ['api', '/api/dataentities/{acronym}/scroll', params] as const
}

export function useGetApiDataentitiesAcronymScroll<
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
        ? getGetApiDataentitiesAcronymScrollKey(params)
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

export function useImmutableGetApiDataentitiesAcronymScroll<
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
        ? getGetApiDataentitiesAcronymScrollKey(params)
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

export function getGetApiDataentitiesAcronymSearchKey(
  params: Parameters<typeof client.api.dataentities>[0],
  options: Parameters<ReturnType<typeof client.api.dataentities>['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/dataentities/{acronym}/search', params, keyArgs] as const
}

export function useGetApiDataentitiesAcronymSearch<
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
        ? getGetApiDataentitiesAcronymSearchKey(params, clientOptions)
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

export function useImmutableGetApiDataentitiesAcronymSearch<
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
        ? getGetApiDataentitiesAcronymSearchKey(params, clientOptions)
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
