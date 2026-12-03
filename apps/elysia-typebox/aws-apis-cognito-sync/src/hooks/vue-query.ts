import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
>(params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>) {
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
      const { data, error } = await client
        .identitypools(toValue(params))
        .bulkpublish.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']>[0]
  >,
) {
  return [
    'identitypools',
    '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .identitypools(toValue(params))
        .identities(toValue(params2))
        .datasets(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .identitypools(toValue(params))
          .identities(toValue(params2))
          .datasets(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']>[0]
  >,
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
        .identitypools(toValue(params))
        .identities(toValue(params2))
        .datasets(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']>[0]
  >,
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
        .identitypools(toValue(params))
        .identities(toValue(params2))
        .datasets(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
) {
  return ['identitypools', '/identitypools/{IdentityPoolId}', toValue(params)] as const
}

export function getIdentitypoolsIdentityPoolIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  options?: Parameters<ReturnType<typeof client.identitypools>['get']>[0],
) {
  return {
    queryKey: computed(() => getIdentitypoolsIdentityPoolIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .identitypools(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.identitypools>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIdentitypoolsIdentityPoolIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIdentitypoolsIdentityPoolIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .identitypools(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
) {
  return [
    'identitypools',
    '/identitypools/{IdentityPoolId}/identities/{IdentityId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .identitypools(toValue(params))
        .identities(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.identitypools>['identities']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .identitypools(toValue(params))
          .identities(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>) {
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
        .identitypools(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
) {
  return ['identitypools', '/identitypools/{IdentityPoolId}/events', toValue(params)] as const
}

export function getIdentitypoolsIdentityPoolIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  options?: Parameters<ReturnType<typeof client.identitypools>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getIdentitypoolsIdentityPoolIdEventsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .identitypools(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.identitypools>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIdentitypoolsIdentityPoolIdEventsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIdentitypoolsIdentityPoolIdEventsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .identitypools(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>) {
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
      const { data, error } = await client.identitypools(toValue(params)).events.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
) {
  return [
    'identitypools',
    '/identitypools/{IdentityPoolId}/configuration',
    toValue(params),
  ] as const
}

export function getIdentitypoolsIdentityPoolIdConfigurationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  options?: Parameters<ReturnType<typeof client.identitypools>['configuration']['get']>[0],
) {
  return {
    queryKey: computed(() => getIdentitypoolsIdentityPoolIdConfigurationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .identitypools(toValue(params))
        .configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.identitypools>['configuration']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIdentitypoolsIdentityPoolIdConfigurationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIdentitypoolsIdentityPoolIdConfigurationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .identitypools(toValue(params))
          .configuration.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>) {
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
      const { data, error } = await client
        .identitypools(toValue(params))
        .configuration.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'identitypools',
    '/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .identitypools(toValue(params))
        .identities(toValue(params2))
        .datasets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .identitypools(toValue(params))
          .identities(toValue(params2))
          .datasets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIdentitypoolsQueryKey(options?: Parameters<typeof client.identitypools.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['identitypools', '/identitypools', keyArgs] as const
}

export function getIdentitypoolsQueryOptions(
  options?: Parameters<typeof client.identitypools.get>[0],
) {
  return {
    queryKey: getIdentitypoolsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.identitypools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIdentitypools<
  TData = Extract<Awaited<ReturnType<typeof client.identitypools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.identitypools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.identitypools.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.identitypools.get>>, { error: null }>['data'],
          ReturnType<typeof getIdentitypoolsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.identitypools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIdentitypoolsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.identitypools.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
    >['records']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .identitypools(toValue(params))
        .identities(toValue(params2))
        .datasets(toValue(params3))
        .records.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .identitypools(toValue(params))
          .identities(toValue(params2))
          .datasets(toValue(params3))
          .records.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identity']>[0]>,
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
        .identitypools(toValue(params))
        .identity(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identity']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
      >['subscriptions']
    >[0]
  >,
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
        .identitypools(toValue(params))
        .identities(toValue(params2))
        .datasets(toValue(params3))
        .subscriptions(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
      >['subscriptions']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
      >['subscriptions']
    >[0]
  >,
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
        .identitypools(toValue(params))
        .identities(toValue(params2))
        .datasets(toValue(params3))
        .subscriptions(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.identitypools>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identitypools>['identities']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.identitypools>['identities']>['datasets']
      >['subscriptions']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
