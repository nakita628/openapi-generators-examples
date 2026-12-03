import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getMetastoreV1MetadataQueryServiceKey() {
  return ['metastore.v1.MetadataQueryService'] as const
}

export function getPostMetastoreV1MetadataQueryServiceQueryMetadataMutationKey() {
  return [
    'metastore.v1.MetadataQueryService',
    '/metastore.v1.MetadataQueryService/QueryMetadata',
    'POST',
  ] as const
}

export function getPostMetastoreV1MetadataQueryServiceQueryMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.MetadataQueryService']['QueryMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['metastore.v1.MetadataQueryService']['QueryMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetastoreV1MetadataQueryServiceQueryMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['metastore.v1.MetadataQueryService'].QueryMetadata.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostMetastoreV1MetadataQueryServiceQueryMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.MetadataQueryService']['QueryMetadata']['post']>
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
              ReturnType<
                (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadata']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadata']['post']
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
    const mutationDefaults = getPostMetastoreV1MetadataQueryServiceQueryMetadataMutationOptions<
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

export function getPostMetastoreV1MetadataQueryServiceQueryMetadataLabelsMutationKey() {
  return [
    'metastore.v1.MetadataQueryService',
    '/metastore.v1.MetadataQueryService/QueryMetadataLabels',
    'POST',
  ] as const
}

export function getPostMetastoreV1MetadataQueryServiceQueryMetadataLabelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadataLabels']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadataLabels']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadataLabels']['post']
      >[0]
      options: Parameters<
        (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadataLabels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetastoreV1MetadataQueryServiceQueryMetadataLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'metastore.v1.MetadataQueryService'
      ].QueryMetadataLabels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMetastoreV1MetadataQueryServiceQueryMetadataLabels<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadataLabels']['post']
      >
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
              ReturnType<
                (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadataLabels']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadataLabels']['post']
            >[0]
            options: Parameters<
              (typeof client)['metastore.v1.MetadataQueryService']['QueryMetadataLabels']['post']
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
    const mutationDefaults =
      getPostMetastoreV1MetadataQueryServiceQueryMetadataLabelsMutationOptions<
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
