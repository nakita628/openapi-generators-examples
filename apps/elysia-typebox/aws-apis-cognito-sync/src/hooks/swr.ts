import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getIdentitypoolsKey() {
  return ['identitypools'] as const
}

export function getPostIdentitypoolsIdentityPoolIdBulkpublishKey() {
  return ['identitypools', '/identitypools/{IdentityPoolId}/bulkpublish', 'POST'] as const
}

export function usePostIdentitypoolsIdentityPoolIdBulkpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['bulkpublish']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identitypools>['bulkpublish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.identitypools>['bulkpublish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.identitypools>['bulkpublish']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdentitypoolsIdentityPoolIdBulkpublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identitypools>['bulkpublish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.identitypools>['bulkpublish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.identitypools>['bulkpublish']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.identitypools>['bulkpublish']['post']>[0]
            options?: Parameters<ReturnType<typeof client.identitypools>['bulkpublish']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .identitypools(params)
          .bulkpublish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameKey(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
) {
  return [
    'identitypools',
    '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameKey(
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
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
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
          .identitypools(params)
          .identities(params2)
          .datasets(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameKey(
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
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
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
          .identitypools(params)
          .identities(params2)
          .datasets(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameKey() {
  return [
    'identitypools',
    '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}',
    'POST',
  ] as const
}

export function usePostIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
          >['post']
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
                ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .identitypools(params)
          .identities(params2)
          .datasets(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameKey() {
  return [
    'identitypools',
    '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}',
    'DELETE',
  ] as const
}

export function useDeleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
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
            ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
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
            ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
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
                ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .identitypools(params)
          .identities(params2)
          .datasets(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIdentitypoolsIdentityPoolIdKey(
  params: Parameters<typeof client.identitypools>[0],
) {
  return ['identitypools', '/identitypools/{IdentityPoolId}', params] as const
}

export function useGetIdentitypoolsIdentityPoolId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.identitypools>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentitypoolsIdentityPoolIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.identitypools(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIdentitypoolsIdentityPoolId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.identitypools>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentitypoolsIdentityPoolIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.identitypools(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIdentitypoolsIdentityPoolIdIdentitiesIdentityIdKey(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
) {
  return [
    'identitypools',
    '/identitypools/{IdentityPoolId}/identities/{IdentityId}',
    params,
    params2,
  ] as const
}

export function useGetIdentitypoolsIdentityPoolIdIdentitiesIdentityId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentitypoolsIdentityPoolIdIdentitiesIdentityIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .identitypools(params)
          .identities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIdentitypoolsIdentityPoolIdIdentitiesIdentityId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentitypoolsIdentityPoolIdIdentitiesIdentityIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .identitypools(params)
          .identities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIdentitypoolsIdentityPoolIdGetBulkPublishDetailsKey() {
  return ['identitypools', '/identitypools/{IdentityPoolId}/getBulkPublishDetails', 'POST'] as const
}

export function usePostIdentitypoolsIdentityPoolIdGetBulkPublishDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.identitypools>['getBulkPublishDetails']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.identitypools>['getBulkPublishDetails']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.identitypools>['getBulkPublishDetails']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.identitypools>['getBulkPublishDetails']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdentitypoolsIdentityPoolIdGetBulkPublishDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.identitypools>['getBulkPublishDetails']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.identitypools>['getBulkPublishDetails']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.identitypools>['getBulkPublishDetails']['post']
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
              ReturnType<typeof client.identitypools>['getBulkPublishDetails']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.identitypools>['getBulkPublishDetails']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .identitypools(params)
          .getBulkPublishDetails.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIdentitypoolsIdentityPoolIdEventsKey(
  params: Parameters<typeof client.identitypools>[0],
) {
  return ['identitypools', '/identitypools/{IdentityPoolId}/events', params] as const
}

export function useGetIdentitypoolsIdentityPoolIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.identitypools>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentitypoolsIdentityPoolIdEventsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.identitypools(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIdentitypoolsIdentityPoolIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.identitypools>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentitypoolsIdentityPoolIdEventsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.identitypools(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIdentitypoolsIdentityPoolIdEventsKey() {
  return ['identitypools', '/identitypools/{IdentityPoolId}/events', 'POST'] as const
}

export function usePostIdentitypoolsIdentityPoolIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.identitypools>['events']['post']>[0]
        options?: Parameters<ReturnType<typeof client.identitypools>['events']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdentitypoolsIdentityPoolIdEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.identitypools>['events']['post']>[0]
        options?: Parameters<ReturnType<typeof client.identitypools>['events']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.identitypools>['events']['post']>[0]
            options?: Parameters<ReturnType<typeof client.identitypools>['events']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .identitypools(params)
          .events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIdentitypoolsIdentityPoolIdConfigurationKey(
  params: Parameters<typeof client.identitypools>[0],
) {
  return ['identitypools', '/identitypools/{IdentityPoolId}/configuration', params] as const
}

export function useGetIdentitypoolsIdentityPoolIdConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.identitypools>['configuration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentitypoolsIdentityPoolIdConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.identitypools(params).configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIdentitypoolsIdentityPoolIdConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.identitypools>['configuration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentitypoolsIdentityPoolIdConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.identitypools(params).configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIdentitypoolsIdentityPoolIdConfigurationKey() {
  return ['identitypools', '/identitypools/{IdentityPoolId}/configuration', 'POST'] as const
}

export function usePostIdentitypoolsIdentityPoolIdConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.identitypools>['configuration']['post']>[0]
        options?: Parameters<ReturnType<typeof client.identitypools>['configuration']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdentitypoolsIdentityPoolIdConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.identitypools>['configuration']['post']>[0]
        options?: Parameters<ReturnType<typeof client.identitypools>['configuration']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.identitypools>['configuration']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.identitypools>['configuration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .identitypools(params)
          .configuration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsKey(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'identitypools',
    '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsKey(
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
            ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .identitypools(params)
          .identities(params2)
          .datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsKey(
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
            ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .identitypools(params)
          .identities(params2)
          .datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIdentitypoolsKey(options?: Parameters<typeof client.identitypools.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['identitypools', '/identitypools', keyArgs] as const
}

export function useGetIdentitypools<
  TError = Exclude<Awaited<ReturnType<typeof client.identitypools.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.identitypools.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.identitypools.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentitypoolsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.identitypools.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.identitypools.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIdentitypools<
  TError = Exclude<Awaited<ReturnType<typeof client.identitypools.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.identitypools.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.identitypools.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentitypoolsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.identitypools.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.identitypools.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsKey(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
    >['records']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'identitypools',
    '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}/records',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecords<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
        >['records']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
            >['records']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
      >['records']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
            >['records']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .identitypools(params)
          .identities(params2)
          .datasets(params3)
          .records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecords<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
        >['records']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
            >['records']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
      >['records']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
            >['records']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .identitypools(params)
          .identities(params2)
          .datasets(params3)
          .records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIdentitypoolsIdentityPoolIdIdentityIdentityIdDeviceKey() {
  return [
    'identitypools',
    '/identitypools/{IdentityPoolId}/identity/{IdentityId}/device',
    'POST',
  ] as const
}

export function usePostIdentitypoolsIdentityPoolIdIdentityIdentityIdDevice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identity']>['device']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identity']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.identitypools>['identity']>['device']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.identitypools>['identity']>['device']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.identitypools>['identity']>['device']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdentitypoolsIdentityPoolIdIdentityIdentityIdDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.identitypools>['identity']>['device']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.identitypools>['identity']>['device']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.identitypools>['identity']>['device']['post']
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
              ReturnType<ReturnType<typeof client.identitypools>['identity']>['device']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.identitypools>['identity']>['device']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .identitypools(params)
          .identity(params2)
          .device.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdKey() {
  return [
    'identitypools',
    '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}/subscriptions/{DeviceId}',
    'POST',
  ] as const
}

export function usePostIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
          >['subscriptions']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
    >['subscriptions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
              >['subscriptions']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
            >['subscriptions']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
            >['subscriptions']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
              >['subscriptions']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
            >['subscriptions']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
            >['subscriptions']
          >['post']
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
                  ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
                >['subscriptions']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
                >['subscriptions']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .identitypools(params)
          .identities(params2)
          .datasets(params3)
          .subscriptions(params4)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdKey() {
  return [
    'identitypools',
    '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}/subscriptions/{DeviceId}',
    'DELETE',
  ] as const
}

export function useDeleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
          >['subscriptions']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
    >['subscriptions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
              >['subscriptions']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
            >['subscriptions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
            >['subscriptions']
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
    getDeleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
              >['subscriptions']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
            >['subscriptions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
            >['subscriptions']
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
                  ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
                >['subscriptions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
                >['subscriptions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .identitypools(params)
          .identities(params2)
          .datasets(params3)
          .subscriptions(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
