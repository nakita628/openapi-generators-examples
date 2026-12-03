import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createPostIdentitypoolsIdentityPoolIdBulkpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['bulkpublish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.identitypools>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIdentitypoolsIdentityPoolIdBulkpublishMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName<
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
  params: () => Parameters<typeof client.identitypools>[0],
  params2: () => Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName<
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
  params: () => Parameters<typeof client.identitypools>[0],
  params2: () => Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName<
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
  params: () => Parameters<typeof client.identitypools>[0],
  params2: () => Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getDeleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIdentitypoolsIdentityPoolId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.identitypools>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdentitypoolsIdentityPoolIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.identitypools>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIdentitypoolsIdentityPoolIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createIdentitypoolsIdentityPoolIdIdentitiesIdentityId<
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
  params: () => Parameters<typeof client.identitypools>[0],
  params2: () => Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostIdentitypoolsIdentityPoolIdGetBulkPublishDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.identitypools>['getBulkPublishDetails']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.identitypools>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIdentitypoolsIdentityPoolIdGetBulkPublishDetailsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIdentitypoolsIdentityPoolIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.identitypools>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdentitypoolsIdentityPoolIdEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.identitypools>['events']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIdentitypoolsIdentityPoolIdEventsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostIdentitypoolsIdentityPoolIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.identitypools>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIdentitypoolsIdentityPoolIdEventsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIdentitypoolsIdentityPoolIdConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.identitypools>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdentitypoolsIdentityPoolIdConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.identitypools>['configuration']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIdentitypoolsIdentityPoolIdConfigurationQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostIdentitypoolsIdentityPoolIdConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.identitypools>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.identitypools>['configuration']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.identitypools>['configuration']['post']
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
    const mutationDefaults = getPostIdentitypoolsIdentityPoolIdConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasets<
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
  params: () => Parameters<typeof client.identitypools>[0],
  params2: () => Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createIdentitypools<
  TData = Extract<Awaited<ReturnType<typeof client.identitypools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.identitypools.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.identitypools.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIdentitypoolsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.identitypools.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIdentitypoolsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecords<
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
  params: () => Parameters<typeof client.identitypools>[0],
  params2: () => Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostIdentitypoolsIdentityPoolIdIdentityIdentityIdDevice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identity']>['device']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.identitypools>[0],
  params2: () => Parameters<ReturnType<typeof client.identitypools>['identity']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostIdentitypoolsIdentityPoolIdIdentityIdentityIdDeviceMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceId<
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
  params: () => Parameters<typeof client.identitypools>[0],
  params2: () => Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
    >['subscriptions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceId<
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
  params: () => Parameters<typeof client.identitypools>[0],
  params2: () => Parameters<ReturnType<typeof client.identitypools>['identities']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
    >['subscriptions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getDeleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
