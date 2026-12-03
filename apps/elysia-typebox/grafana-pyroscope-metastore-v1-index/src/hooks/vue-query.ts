import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getMetastoreV1IndexServiceKey() {
  return ['metastore.v1.IndexService'] as const
}

export function getPostMetastoreV1IndexServiceAddBlockMutationKey() {
  return ['metastore.v1.IndexService', '/metastore.v1.IndexService/AddBlock', 'POST'] as const
}

export function getPostMetastoreV1IndexServiceAddBlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['metastore.v1.IndexService']['AddBlock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['metastore.v1.IndexService']['AddBlock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['metastore.v1.IndexService']['AddBlock']['post']>[0]
      options: Parameters<(typeof client)['metastore.v1.IndexService']['AddBlock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetastoreV1IndexServiceAddBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['metastore.v1.IndexService'].AddBlock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMetastoreV1IndexServiceAddBlock<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['metastore.v1.IndexService']['AddBlock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['metastore.v1.IndexService']['AddBlock']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['metastore.v1.IndexService']['AddBlock']['post']>[0]
            options: Parameters<(typeof client)['metastore.v1.IndexService']['AddBlock']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetastoreV1IndexServiceAddBlockMutationOptions<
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

export function getPostMetastoreV1IndexServiceGetBlockMetadataMutationKey() {
  return [
    'metastore.v1.IndexService',
    '/metastore.v1.IndexService/GetBlockMetadata',
    'POST',
  ] as const
}

export function getPostMetastoreV1IndexServiceGetBlockMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.IndexService']['GetBlockMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['metastore.v1.IndexService']['GetBlockMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['metastore.v1.IndexService']['GetBlockMetadata']['post']>[0]
      options: Parameters<
        (typeof client)['metastore.v1.IndexService']['GetBlockMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetastoreV1IndexServiceGetBlockMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['metastore.v1.IndexService'].GetBlockMetadata.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostMetastoreV1IndexServiceGetBlockMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.IndexService']['GetBlockMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['metastore.v1.IndexService']['GetBlockMetadata']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['metastore.v1.IndexService']['GetBlockMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['metastore.v1.IndexService']['GetBlockMetadata']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetastoreV1IndexServiceGetBlockMetadataMutationOptions<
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
