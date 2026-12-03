import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getMetastoreV1MetadataQueryServiceKey() {
  return ['metastore.v1.MetadataQueryService'] as const
}

export function getPostMetastoreV1MetadataQueryServiceQueryMetadataKey() {
  return [
    'metastore.v1.MetadataQueryService',
    '/metastore.v1.MetadataQueryService/QueryMetadata',
    'POST',
  ] as const
}

export function usePostMetastoreV1MetadataQueryServiceQueryMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.MetadataQueryService']['QueryMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['metastore.v1.MetadataQueryService']['QueryMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetastoreV1MetadataQueryServiceQueryMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['metastore.v1.MetadataQueryService']['QueryMetadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadata']['post']
        >[0]
        options: Parameters<
          (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadata']['post']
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
              (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'metastore.v1.MetadataQueryService'
        ].QueryMetadata.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetastoreV1MetadataQueryServiceQueryMetadataLabelsKey() {
  return [
    'metastore.v1.MetadataQueryService',
    '/metastore.v1.MetadataQueryService/QueryMetadataLabels',
    'POST',
  ] as const
}

export function usePostMetastoreV1MetadataQueryServiceQueryMetadataLabels<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadataLabels']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadataLabels']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadataLabels']['post']
      >[0]
      options: Parameters<
        (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadataLabels']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetastoreV1MetadataQueryServiceQueryMetadataLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadataLabels']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadataLabels']['post']
        >[0]
        options: Parameters<
          (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadataLabels']['post']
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
              (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadataLabels']['post']
            >[0]
            options: Parameters<
              (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadataLabels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'metastore.v1.MetadataQueryService'
        ].QueryMetadataLabels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
