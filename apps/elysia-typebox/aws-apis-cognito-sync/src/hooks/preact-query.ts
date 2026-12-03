import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getIdentitypoolsKey() {
  return ['identitypools'] as const
}

export function getPostIdentitypoolsIdentityPoolIdBulkpublishMutationKey() {
  return ['identitypools', '/identitypools/{IdentityPoolId}/bulkpublish', 'POST'] as const
}

export function getPostIdentitypoolsIdentityPoolIdBulkpublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['bulkpublish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.identitypools>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.identitypools>['bulkpublish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.identitypools>['bulkpublish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.identitypools>['bulkpublish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdentitypoolsIdentityPoolIdBulkpublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.identitypools(params).bulkpublish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIdentitypoolsIdentityPoolIdBulkpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['bulkpublish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.identitypools>['bulkpublish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.identitypools>['bulkpublish']['post']>[0]
          options?: Parameters<ReturnType<typeof client.identitypools>['bulkpublish']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIdentitypoolsIdentityPoolIdBulkpublishMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameQueryKey(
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

export function getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameQueryKey>
  >({
    queryKey: getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .identitypools(params)
        .identities(params2)
        .datasets(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameMutationKey() {
  return [
    'identitypools',
    '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}',
    'POST',
  ] as const
}

export function getPostIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .identitypools(params)
        .identities(params2)
        .datasets(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameMutationKey() {
  return [
    'identitypools',
    '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}',
    'DELETE',
  ] as const
}

export function getDeleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .identitypools(params)
        .identities(params2)
        .datasets(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIdentitypoolsIdentityPoolIdQueryKey(
  params: Parameters<typeof client.identitypools>[0],
) {
  return ['identitypools', '/identitypools/{IdentityPoolId}', params] as const
}

export function getIdentitypoolsIdentityPoolIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: Parameters<ReturnType<typeof client.identitypools>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdentitypoolsIdentityPoolIdQueryKey>
  >({
    queryKey: getIdentitypoolsIdentityPoolIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .identitypools(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIdentitypoolsIdentityPoolId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdentitypoolsIdentityPoolIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.identitypools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIdentitypoolsIdentityPoolIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIdentitypoolsIdentityPoolId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdentitypoolsIdentityPoolIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.identitypools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIdentitypoolsIdentityPoolIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdQueryKey(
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

export function getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdQueryKey>
  >({
    queryKey: getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .identitypools(params)
        .identities(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIdentitypoolsIdentityPoolIdIdentitiesIdentityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIdentitypoolsIdentityPoolIdIdentitiesIdentityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIdentitypoolsIdentityPoolIdGetBulkPublishDetailsMutationKey() {
  return ['identitypools', '/identitypools/{IdentityPoolId}/getBulkPublishDetails', 'POST'] as const
}

export function getPostIdentitypoolsIdentityPoolIdGetBulkPublishDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.identitypools>['getBulkPublishDetails']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.identitypools>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.identitypools>['getBulkPublishDetails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.identitypools>['getBulkPublishDetails']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.identitypools>['getBulkPublishDetails']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdentitypoolsIdentityPoolIdGetBulkPublishDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .identitypools(params)
        .getBulkPublishDetails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIdentitypoolsIdentityPoolIdGetBulkPublishDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.identitypools>['getBulkPublishDetails']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.identitypools>['getBulkPublishDetails']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.identitypools>['getBulkPublishDetails']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.identitypools>['getBulkPublishDetails']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIdentitypoolsIdentityPoolIdGetBulkPublishDetailsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIdentitypoolsIdentityPoolIdEventsQueryKey(
  params: Parameters<typeof client.identitypools>[0],
) {
  return ['identitypools', '/identitypools/{IdentityPoolId}/events', params] as const
}

export function getIdentitypoolsIdentityPoolIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: Parameters<ReturnType<typeof client.identitypools>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdentitypoolsIdentityPoolIdEventsQueryKey>
  >({
    queryKey: getIdentitypoolsIdentityPoolIdEventsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .identitypools(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIdentitypoolsIdentityPoolIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdentitypoolsIdentityPoolIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.identitypools>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIdentitypoolsIdentityPoolIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIdentitypoolsIdentityPoolIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdentitypoolsIdentityPoolIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.identitypools>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIdentitypoolsIdentityPoolIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIdentitypoolsIdentityPoolIdEventsMutationKey() {
  return ['identitypools', '/identitypools/{IdentityPoolId}/events', 'POST'] as const
}

export function getPostIdentitypoolsIdentityPoolIdEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.identitypools>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.identitypools>['events']['post']>[0]
      options?: Parameters<ReturnType<typeof client.identitypools>['events']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdentitypoolsIdentityPoolIdEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.identitypools(params).events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIdentitypoolsIdentityPoolIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.identitypools>['events']['post']>[0]
          options?: Parameters<ReturnType<typeof client.identitypools>['events']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIdentitypoolsIdentityPoolIdEventsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIdentitypoolsIdentityPoolIdConfigurationQueryKey(
  params: Parameters<typeof client.identitypools>[0],
) {
  return ['identitypools', '/identitypools/{IdentityPoolId}/configuration', params] as const
}

export function getIdentitypoolsIdentityPoolIdConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: Parameters<ReturnType<typeof client.identitypools>['configuration']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdentitypoolsIdentityPoolIdConfigurationQueryKey>
  >({
    queryKey: getIdentitypoolsIdentityPoolIdConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .identitypools(params)
        .configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIdentitypoolsIdentityPoolIdConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdentitypoolsIdentityPoolIdConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.identitypools>['configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIdentitypoolsIdentityPoolIdConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIdentitypoolsIdentityPoolIdConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdentitypoolsIdentityPoolIdConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.identitypools>['configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIdentitypoolsIdentityPoolIdConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIdentitypoolsIdentityPoolIdConfigurationMutationKey() {
  return ['identitypools', '/identitypools/{IdentityPoolId}/configuration', 'POST'] as const
}

export function getPostIdentitypoolsIdentityPoolIdConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.identitypools>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.identitypools>['configuration']['post']>[0]
      options?: Parameters<ReturnType<typeof client.identitypools>['configuration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdentitypoolsIdentityPoolIdConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.identitypools(params).configuration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIdentitypoolsIdentityPoolIdConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.identitypools>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.identitypools>['configuration']['post']>[0]
          options?: Parameters<ReturnType<typeof client.identitypools>['configuration']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIdentitypoolsIdentityPoolIdConfigurationMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsQueryKey(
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

export function getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsQueryKey>
  >({
    queryKey: getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .identitypools(params)
        .identities(params2)
        .datasets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasets<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasets<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getIdentitypoolsQueryKey(options?: Parameters<typeof client.identitypools.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['identitypools', '/identitypools', keyArgs] as const
}

export function getIdentitypoolsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.identitypools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.identitypools.get>>['error'], null>,
>(options?: Parameters<typeof client.identitypools.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.identitypools.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIdentitypoolsQueryKey>
  >({
    queryKey: getIdentitypoolsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.identitypools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIdentitypools<
  TData = Extract<Awaited<ReturnType<typeof client.identitypools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.identitypools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.identitypools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIdentitypoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.identitypools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIdentitypoolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIdentitypools<
  TData = Extract<Awaited<ReturnType<typeof client.identitypools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.identitypools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.identitypools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIdentitypoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.identitypools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIdentitypoolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsQueryKey(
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

export function getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
        >['records']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
    >['records']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsQueryKey
    >
  >({
    queryKey: getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .identitypools(params)
        .identities(params2)
        .datasets(params3)
        .records.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecords<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
        >['records']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
      >['records']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecords<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
        >['records']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
      >['records']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIdentitypoolsIdentityPoolIdIdentityIdentityIdDeviceMutationKey() {
  return [
    'identitypools',
    '/identitypools/{IdentityPoolId}/identity/{IdentityId}/device',
    'POST',
  ] as const
}

export function getPostIdentitypoolsIdentityPoolIdIdentityIdentityIdDeviceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identity']>['device']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identity']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.identitypools>['identity']>['device']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.identitypools>['identity']>['device']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.identitypools>['identity']>['device']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdentitypoolsIdentityPoolIdIdentityIdentityIdDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .identitypools(params)
        .identity(params2)
        .device.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIdentitypoolsIdentityPoolIdIdentityIdentityIdDevice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identity']>['device']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.identitypools>[0],
  params2: Parameters<ReturnType<typeof client.identitypools>['identity']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.identitypools>['identity']>['device']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.identitypools>['identity']>['device']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.identitypools>['identity']>['device']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostIdentitypoolsIdentityPoolIdIdentityIdentityIdDeviceMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdMutationKey() {
  return [
    'identitypools',
    '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}/subscriptions/{DeviceId}',
    'POST',
  ] as const
}

export function getPostIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .identitypools(params)
        .identities(params2)
        .datasets(params3)
        .subscriptions(params4)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdMutationKey() {
  return [
    'identitypools',
    '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}/subscriptions/{DeviceId}',
    'DELETE',
  ] as const
}

export function getDeleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .identitypools(params)
        .identities(params2)
        .datasets(params3)
        .subscriptions(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
