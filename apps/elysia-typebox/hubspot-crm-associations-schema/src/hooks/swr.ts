import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getGetCrmAssociations202609DefinitionsConfigurationsAllKey() {
  return ['crm', '/crm/associations/2026-09/definitions/configurations/all'] as const
}

export function useGetCrmAssociations202609DefinitionsConfigurationsAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmAssociations202609DefinitionsConfigurationsAllKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.associations['2026-09'].definitions.configurations.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmAssociations202609DefinitionsConfigurationsAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmAssociations202609DefinitionsConfigurationsAllKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.associations['2026-09'].definitions.configurations.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeKey(
  params: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
  >[0],
) {
  return [
    'crm',
    '/crm/associations/2026-09/definitions/configurations/{fromObjectType}/{toObjectType}',
    params,
    params2,
  ] as const
}

export function useGetCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.crm.associations)['2026-09']['definitions']['configurations']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeKey(
            params,
            params2,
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
                (typeof client.crm.associations)['2026-09']['definitions']['configurations']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.associations['2026-09'].definitions
          .configurations(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.crm.associations)['2026-09']['definitions']['configurations']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeKey(
            params,
            params2,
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
                (typeof client.crm.associations)['2026-09']['definitions']['configurations']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.associations['2026-09'].definitions
          .configurations(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreateKey() {
  return [
    'crm',
    '/crm/associations/2026-09/definitions/configurations/{fromObjectType}/{toObjectType}/batch/create',
    'POST',
  ] as const
}

export function usePostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['batch']['create']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.crm.associations)['2026-09']['definitions']['configurations']
              >
            >['batch']['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
          >['batch']['create']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
          >['batch']['create']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.crm.associations)['2026-09']['definitions']['configurations']
              >
            >['batch']['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
          >['batch']['create']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
          >['batch']['create']['post']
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
                ReturnType<
                  (typeof client.crm.associations)['2026-09']['definitions']['configurations']
                >
              >['batch']['create']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.crm.associations)['2026-09']['definitions']['configurations']
                >
              >['batch']['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.associations['2026-09'].definitions
          .configurations(params)(params2)
          .batch.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurgeKey() {
  return [
    'crm',
    '/crm/associations/2026-09/definitions/configurations/{fromObjectType}/{toObjectType}/batch/purge',
    'POST',
  ] as const
}

export function usePostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurge<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['batch']['purge']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.crm.associations)['2026-09']['definitions']['configurations']
              >
            >['batch']['purge']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
          >['batch']['purge']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
          >['batch']['purge']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurgeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.crm.associations)['2026-09']['definitions']['configurations']
              >
            >['batch']['purge']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
          >['batch']['purge']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
          >['batch']['purge']['post']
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
                ReturnType<
                  (typeof client.crm.associations)['2026-09']['definitions']['configurations']
                >
              >['batch']['purge']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.crm.associations)['2026-09']['definitions']['configurations']
                >
              >['batch']['purge']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.associations['2026-09'].definitions
          .configurations(params)(params2)
          .batch.purge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdateKey() {
  return [
    'crm',
    '/crm/associations/2026-09/definitions/configurations/{fromObjectType}/{toObjectType}/batch/update',
    'POST',
  ] as const
}

export function usePostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['batch']['update']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.crm.associations)['2026-09']['definitions']['configurations']
              >
            >['batch']['update']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
          >['batch']['update']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
          >['batch']['update']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.crm.associations)['2026-09']['definitions']['configurations']
              >
            >['batch']['update']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
          >['batch']['update']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
          >['batch']['update']['post']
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
                ReturnType<
                  (typeof client.crm.associations)['2026-09']['definitions']['configurations']
                >
              >['batch']['update']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.crm.associations)['2026-09']['definitions']['configurations']
                >
              >['batch']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.associations['2026-09'].definitions
          .configurations(params)(params2)
          .batch.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmAssociations202609FromObjectTypeToObjectTypeLabelsKey(
  params: Parameters<(typeof client.crm.associations)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.associations)['2026-09']>>[0],
) {
  return [
    'crm',
    '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/labels',
    params,
    params2,
  ] as const
}

export function useGetCrmAssociations202609FromObjectTypeToObjectTypeLabels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.associations)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.associations)['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmAssociations202609FromObjectTypeToObjectTypeLabelsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.associations['2026-09'](params)(params2).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmAssociations202609FromObjectTypeToObjectTypeLabels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.associations)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.associations)['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmAssociations202609FromObjectTypeToObjectTypeLabelsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.associations['2026-09'](params)(params2).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCrmAssociations202609FromObjectTypeToObjectTypeLabelsKey() {
  return ['crm', '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/labels', 'PUT'] as const
}

export function usePutCrmAssociations202609FromObjectTypeToObjectTypeLabels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.associations)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.associations)['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCrmAssociations202609FromObjectTypeToObjectTypeLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['put']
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
              ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.associations['2026-09'](params)(
          params2,
        ).labels.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmAssociations202609FromObjectTypeToObjectTypeLabelsKey() {
  return [
    'crm',
    '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/labels',
    'POST',
  ] as const
}

export function usePostCrmAssociations202609FromObjectTypeToObjectTypeLabels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.associations)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.associations)['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmAssociations202609FromObjectTypeToObjectTypeLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['post']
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
              ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.associations['2026-09'](params)(
          params2,
        ).labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeIdKey() {
  return [
    'crm',
    '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/labels/{associationTypeId}',
    'DELETE',
  ] as const
}

export function useDeleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.associations)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.associations)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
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
            ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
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
    getDeleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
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
            ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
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
                ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.associations['2026-09'](params)(params2)
          .labels(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
