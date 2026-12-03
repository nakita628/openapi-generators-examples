import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getMetastoreV1IndexServiceKey() {
  return ['metastore.v1.IndexService'] as const
}

export function getPostMetastoreV1IndexServiceAddBlockKey() {
  return ['metastore.v1.IndexService', '/metastore.v1.IndexService/AddBlock', 'POST'] as const
}

export function usePostMetastoreV1IndexServiceAddBlock<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['metastore.v1.IndexService']['AddBlock']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['metastore.v1.IndexService']['AddBlock']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['metastore.v1.IndexService']['AddBlock']['post']>[0]
      options: Parameters<(typeof client)['metastore.v1.IndexService']['AddBlock']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetastoreV1IndexServiceAddBlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['metastore.v1.IndexService']['AddBlock']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['metastore.v1.IndexService']['AddBlock']['post']>[0]
        options: Parameters<(typeof client)['metastore.v1.IndexService']['AddBlock']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['metastore.v1.IndexService']['AddBlock']['post']>[0]
            options: Parameters<(typeof client)['metastore.v1.IndexService']['AddBlock']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['metastore.v1.IndexService'].AddBlock.post(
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

export function getPostMetastoreV1IndexServiceGetBlockMetadataKey() {
  return [
    'metastore.v1.IndexService',
    '/metastore.v1.IndexService/GetBlockMetadata',
    'POST',
  ] as const
}

export function usePostMetastoreV1IndexServiceGetBlockMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.IndexService']['GetBlockMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['metastore.v1.IndexService']['GetBlockMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['metastore.v1.IndexService']['GetBlockMetadata']['post']>[0]
      options: Parameters<
        (typeof client)['metastore.v1.IndexService']['GetBlockMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetastoreV1IndexServiceGetBlockMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['metastore.v1.IndexService']['GetBlockMetadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['metastore.v1.IndexService']['GetBlockMetadata']['post']
        >[0]
        options: Parameters<
          (typeof client)['metastore.v1.IndexService']['GetBlockMetadata']['post']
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
              (typeof client)['metastore.v1.IndexService']['GetBlockMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['metastore.v1.IndexService']['GetBlockMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['metastore.v1.IndexService'].GetBlockMetadata.post(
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
