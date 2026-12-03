import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPostMetastoreV1IndexServiceAddBlock<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['metastore.v1.IndexService']['AddBlock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMetastoreV1IndexServiceAddBlockMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostMetastoreV1IndexServiceGetBlockMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.IndexService']['GetBlockMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMetastoreV1IndexServiceGetBlockMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
