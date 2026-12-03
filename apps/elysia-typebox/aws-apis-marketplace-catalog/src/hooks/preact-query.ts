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

export function getCancelChangeSetCatalogChangeSetIdKey() {
  return ['CancelChangeSet#catalog&changeSetId'] as const
}

export function getDeleteResourcePolicyResourceArnKey() {
  return ['DeleteResourcePolicy#resourceArn'] as const
}

export function getDescribeChangeSetCatalogChangeSetIdKey() {
  return ['DescribeChangeSet#catalog&changeSetId'] as const
}

export function getDescribeEntityCatalogEntityIdKey() {
  return ['DescribeEntity#catalog&entityId'] as const
}

export function getGetResourcePolicyResourceArnKey() {
  return ['GetResourcePolicy#resourceArn'] as const
}

export function getListChangeSetsKey() {
  return ['ListChangeSets'] as const
}

export function getListEntitiesKey() {
  return ['ListEntities'] as const
}

export function getListTagsForResourceKey() {
  return ['ListTagsForResource'] as const
}

export function getPutResourcePolicyKey() {
  return ['PutResourcePolicy'] as const
}

export function getStartChangeSetKey() {
  return ['StartChangeSet'] as const
}

export function getTagResourceKey() {
  return ['TagResource'] as const
}

export function getUntagResourceKey() {
  return ['UntagResource'] as const
}

export function getPatchCancelChangeSetCatalogChangeSetIdMutationKey() {
  return [
    'CancelChangeSet#catalog&changeSetId',
    '/CancelChangeSet#catalog&changeSetId',
    'PATCH',
  ] as const
}

export function getPatchCancelChangeSetCatalogChangeSetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['CancelChangeSet#catalog&changeSetId']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['CancelChangeSet#catalog&changeSetId']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['CancelChangeSet#catalog&changeSetId']['patch']>[0]
      options: Parameters<(typeof client)['CancelChangeSet#catalog&changeSetId']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCancelChangeSetCatalogChangeSetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['CancelChangeSet#catalog&changeSetId'].patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchCancelChangeSetCatalogChangeSetId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['CancelChangeSet#catalog&changeSetId']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['CancelChangeSet#catalog&changeSetId']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['CancelChangeSet#catalog&changeSetId']['patch']>[0]
          options: Parameters<(typeof client)['CancelChangeSet#catalog&changeSetId']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCancelChangeSetCatalogChangeSetIdMutationOptions<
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

export function getDeleteDeleteResourcePolicyResourceArnMutationKey() {
  return [
    'DeleteResourcePolicy#resourceArn',
    '/DeleteResourcePolicy#resourceArn',
    'DELETE',
  ] as const
}

export function getDeleteDeleteResourcePolicyResourceArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DeleteResourcePolicy#resourceArn']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['DeleteResourcePolicy#resourceArn']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['DeleteResourcePolicy#resourceArn']['delete']>[0]
      options: Parameters<(typeof client)['DeleteResourcePolicy#resourceArn']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeleteResourcePolicyResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['DeleteResourcePolicy#resourceArn'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeleteResourcePolicyResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DeleteResourcePolicy#resourceArn']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['DeleteResourcePolicy#resourceArn']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['DeleteResourcePolicy#resourceArn']['delete']>[0]
          options: Parameters<(typeof client)['DeleteResourcePolicy#resourceArn']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDeleteResourcePolicyResourceArnMutationOptions<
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

export function getDescribeChangeSetCatalogChangeSetIdQueryKey(
  options: Parameters<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'DescribeChangeSet#catalog&changeSetId',
    '/DescribeChangeSet#catalog&changeSetId',
    keyArgs,
  ] as const
}

export function getDescribeChangeSetCatalogChangeSetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDescribeChangeSetCatalogChangeSetIdQueryKey>
  >({
    queryKey: getDescribeChangeSetCatalogChangeSetIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['DescribeChangeSet#catalog&changeSetId'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDescribeChangeSetCatalogChangeSetId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDescribeChangeSetCatalogChangeSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDescribeChangeSetCatalogChangeSetIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDescribeChangeSetCatalogChangeSetId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDescribeChangeSetCatalogChangeSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDescribeChangeSetCatalogChangeSetIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDescribeEntityCatalogEntityIdQueryKey(
  options: Parameters<(typeof client)['DescribeEntity#catalog&entityId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['DescribeEntity#catalog&entityId', '/DescribeEntity#catalog&entityId', keyArgs] as const
}

export function getDescribeEntityCatalogEntityIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['DescribeEntity#catalog&entityId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DescribeEntity#catalog&entityId']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['DescribeEntity#catalog&entityId']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['DescribeEntity#catalog&entityId']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDescribeEntityCatalogEntityIdQueryKey>
  >({
    queryKey: getDescribeEntityCatalogEntityIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['DescribeEntity#catalog&entityId'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDescribeEntityCatalogEntityId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['DescribeEntity#catalog&entityId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DescribeEntity#catalog&entityId']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['DescribeEntity#catalog&entityId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDescribeEntityCatalogEntityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['DescribeEntity#catalog&entityId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDescribeEntityCatalogEntityIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDescribeEntityCatalogEntityId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['DescribeEntity#catalog&entityId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DescribeEntity#catalog&entityId']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['DescribeEntity#catalog&entityId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDescribeEntityCatalogEntityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['DescribeEntity#catalog&entityId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDescribeEntityCatalogEntityIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGetResourcePolicyResourceArnQueryKey(
  options: Parameters<(typeof client)['GetResourcePolicy#resourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['GetResourcePolicy#resourceArn', '/GetResourcePolicy#resourceArn', keyArgs] as const
}

export function getGetResourcePolicyResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetResourcePolicy#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetResourcePolicy#resourceArn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['GetResourcePolicy#resourceArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['GetResourcePolicy#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetResourcePolicyResourceArnQueryKey>
  >({
    queryKey: getGetResourcePolicyResourceArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['GetResourcePolicy#resourceArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetResourcePolicyResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetResourcePolicy#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetResourcePolicy#resourceArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetResourcePolicy#resourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetResourcePolicyResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetResourcePolicy#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetResourcePolicyResourceArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetResourcePolicyResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetResourcePolicy#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetResourcePolicy#resourceArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetResourcePolicy#resourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetResourcePolicyResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetResourcePolicy#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetResourcePolicyResourceArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostListChangeSetsMutationKey() {
  return ['ListChangeSets', '/ListChangeSets', 'POST'] as const
}

export function getPostListChangeSetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListChangeSets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListChangeSets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListChangeSets.post>[0]
      options?: Parameters<typeof client.ListChangeSets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListChangeSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListChangeSets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListChangeSets<
  TError = Exclude<Awaited<ReturnType<typeof client.ListChangeSets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ListChangeSets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ListChangeSets.post>[0]
          options?: Parameters<typeof client.ListChangeSets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListChangeSetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListEntitiesMutationKey() {
  return ['ListEntities', '/ListEntities', 'POST'] as const
}

export function getPostListEntitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListEntities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListEntities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListEntities.post>[0]
      options?: Parameters<typeof client.ListEntities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListEntities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.ListEntities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ListEntities.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ListEntities.post>[0]
          options?: Parameters<typeof client.ListEntities.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListEntitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListTagsForResourceMutationKey() {
  return ['ListTagsForResource', '/ListTagsForResource', 'POST'] as const
}

export function getPostListTagsForResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListTagsForResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListTagsForResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListTagsForResource.post>[0]
      options?: Parameters<typeof client.ListTagsForResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListTagsForResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListTagsForResource<
  TError = Exclude<Awaited<ReturnType<typeof client.ListTagsForResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.ListTagsForResource.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.ListTagsForResource.post>[0]
          options?: Parameters<typeof client.ListTagsForResource.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListTagsForResourceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPutResourcePolicyMutationKey() {
  return ['PutResourcePolicy', '/PutResourcePolicy', 'POST'] as const
}

export function getPostPutResourcePolicyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PutResourcePolicy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.PutResourcePolicy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.PutResourcePolicy.post>[0]
      options?: Parameters<typeof client.PutResourcePolicy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPutResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PutResourcePolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPutResourcePolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.PutResourcePolicy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.PutResourcePolicy.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.PutResourcePolicy.post>[0]
          options?: Parameters<typeof client.PutResourcePolicy.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPutResourcePolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStartChangeSetMutationKey() {
  return ['StartChangeSet', '/StartChangeSet', 'POST'] as const
}

export function getPostStartChangeSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.StartChangeSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.StartChangeSet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.StartChangeSet.post>[0]
      options?: Parameters<typeof client.StartChangeSet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStartChangeSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.StartChangeSet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStartChangeSet<
  TError = Exclude<Awaited<ReturnType<typeof client.StartChangeSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.StartChangeSet.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.StartChangeSet.post>[0]
          options?: Parameters<typeof client.StartChangeSet.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStartChangeSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTagResourceMutationKey() {
  return ['TagResource', '/TagResource', 'POST'] as const
}

export function getPostTagResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.TagResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.TagResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.TagResource.post>[0]
      options?: Parameters<typeof client.TagResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TagResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagResource<
  TError = Exclude<Awaited<ReturnType<typeof client.TagResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.TagResource.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.TagResource.post>[0]
          options?: Parameters<typeof client.TagResource.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagResourceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUntagResourceMutationKey() {
  return ['UntagResource', '/UntagResource', 'POST'] as const
}

export function getPostUntagResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UntagResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UntagResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UntagResource.post>[0]
      options?: Parameters<typeof client.UntagResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UntagResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUntagResource<
  TError = Exclude<Awaited<ReturnType<typeof client.UntagResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.UntagResource.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.UntagResource.post>[0]
          options?: Parameters<typeof client.UntagResource.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUntagResourceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
