import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPatchCancelChangeSetCatalogChangeSetIdKey() {
  return [
    'CancelChangeSet#catalog&changeSetId',
    '/CancelChangeSet#catalog&changeSetId',
    'PATCH',
  ] as const
}

export function usePatchCancelChangeSetCatalogChangeSetId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['CancelChangeSet#catalog&changeSetId']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['CancelChangeSet#catalog&changeSetId']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['CancelChangeSet#catalog&changeSetId']['patch']>[0]
      options: Parameters<(typeof client)['CancelChangeSet#catalog&changeSetId']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCancelChangeSetCatalogChangeSetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['CancelChangeSet#catalog&changeSetId']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['CancelChangeSet#catalog&changeSetId']['patch']>[0]
        options: Parameters<(typeof client)['CancelChangeSet#catalog&changeSetId']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['CancelChangeSet#catalog&changeSetId']['patch']>[0]
            options: Parameters<(typeof client)['CancelChangeSet#catalog&changeSetId']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['CancelChangeSet#catalog&changeSetId'].patch(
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

export function getDeleteDeleteResourcePolicyResourceArnKey() {
  return [
    'DeleteResourcePolicy#resourceArn',
    '/DeleteResourcePolicy#resourceArn',
    'DELETE',
  ] as const
}

export function useDeleteDeleteResourcePolicyResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DeleteResourcePolicy#resourceArn']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['DeleteResourcePolicy#resourceArn']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['DeleteResourcePolicy#resourceArn']['delete']>[0]
      options: Parameters<(typeof client)['DeleteResourcePolicy#resourceArn']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDeleteResourcePolicyResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['DeleteResourcePolicy#resourceArn']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['DeleteResourcePolicy#resourceArn']['delete']>[0]
        options: Parameters<(typeof client)['DeleteResourcePolicy#resourceArn']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['DeleteResourcePolicy#resourceArn']['delete']>[0]
            options: Parameters<(typeof client)['DeleteResourcePolicy#resourceArn']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['DeleteResourcePolicy#resourceArn'].delete(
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

export function getGetDescribeChangeSetCatalogChangeSetIdKey(
  options: Parameters<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'DescribeChangeSet#catalog&changeSetId',
    '/DescribeChangeSet#catalog&changeSetId',
    keyArgs,
  ] as const
}

export function useGetDescribeChangeSetCatalogChangeSetId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDescribeChangeSetCatalogChangeSetIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['DescribeChangeSet#catalog&changeSetId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDescribeChangeSetCatalogChangeSetId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDescribeChangeSetCatalogChangeSetIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['DescribeChangeSet#catalog&changeSetId']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['DescribeChangeSet#catalog&changeSetId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDescribeEntityCatalogEntityIdKey(
  options: Parameters<(typeof client)['DescribeEntity#catalog&entityId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['DescribeEntity#catalog&entityId', '/DescribeEntity#catalog&entityId', keyArgs] as const
}

export function useGetDescribeEntityCatalogEntityId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DescribeEntity#catalog&entityId']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['DescribeEntity#catalog&entityId']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['DescribeEntity#catalog&entityId']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDescribeEntityCatalogEntityIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['DescribeEntity#catalog&entityId']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['DescribeEntity#catalog&entityId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDescribeEntityCatalogEntityId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DescribeEntity#catalog&entityId']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['DescribeEntity#catalog&entityId']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['DescribeEntity#catalog&entityId']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDescribeEntityCatalogEntityIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['DescribeEntity#catalog&entityId']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['DescribeEntity#catalog&entityId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetResourcePolicyResourceArnKey(
  options: Parameters<(typeof client)['GetResourcePolicy#resourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['GetResourcePolicy#resourceArn', '/GetResourcePolicy#resourceArn', keyArgs] as const
}

export function useGetGetResourcePolicyResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetResourcePolicy#resourceArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetResourcePolicy#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetResourcePolicy#resourceArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetResourcePolicyResourceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['GetResourcePolicy#resourceArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['GetResourcePolicy#resourceArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetResourcePolicyResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetResourcePolicy#resourceArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetResourcePolicy#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetResourcePolicy#resourceArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetResourcePolicyResourceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['GetResourcePolicy#resourceArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['GetResourcePolicy#resourceArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostListChangeSetsKey() {
  return ['ListChangeSets', '/ListChangeSets', 'POST'] as const
}

export function usePostListChangeSets<
  TError = Exclude<Awaited<ReturnType<typeof client.ListChangeSets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListChangeSets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListChangeSets.post>[0]
      options?: Parameters<typeof client.ListChangeSets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListChangeSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListChangeSets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListChangeSets.post>[0]
        options?: Parameters<typeof client.ListChangeSets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListChangeSets.post>[0]
            options?: Parameters<typeof client.ListChangeSets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListChangeSets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListEntitiesKey() {
  return ['ListEntities', '/ListEntities', 'POST'] as const
}

export function usePostListEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.ListEntities.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListEntities.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListEntities.post>[0]
      options?: Parameters<typeof client.ListEntities.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListEntities.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListEntities.post>[0]
        options?: Parameters<typeof client.ListEntities.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListEntities.post>[0]
            options?: Parameters<typeof client.ListEntities.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListEntities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListTagsForResourceKey() {
  return ['ListTagsForResource', '/ListTagsForResource', 'POST'] as const
}

export function usePostListTagsForResource<
  TError = Exclude<Awaited<ReturnType<typeof client.ListTagsForResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListTagsForResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListTagsForResource.post>[0]
      options?: Parameters<typeof client.ListTagsForResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListTagsForResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListTagsForResource.post>[0]
        options?: Parameters<typeof client.ListTagsForResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListTagsForResource.post>[0]
            options?: Parameters<typeof client.ListTagsForResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListTagsForResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPutResourcePolicyKey() {
  return ['PutResourcePolicy', '/PutResourcePolicy', 'POST'] as const
}

export function usePostPutResourcePolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.PutResourcePolicy.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.PutResourcePolicy.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.PutResourcePolicy.post>[0]
      options?: Parameters<typeof client.PutResourcePolicy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPutResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.PutResourcePolicy.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.PutResourcePolicy.post>[0]
        options?: Parameters<typeof client.PutResourcePolicy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.PutResourcePolicy.post>[0]
            options?: Parameters<typeof client.PutResourcePolicy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.PutResourcePolicy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStartChangeSetKey() {
  return ['StartChangeSet', '/StartChangeSet', 'POST'] as const
}

export function usePostStartChangeSet<
  TError = Exclude<Awaited<ReturnType<typeof client.StartChangeSet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.StartChangeSet.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.StartChangeSet.post>[0]
      options?: Parameters<typeof client.StartChangeSet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStartChangeSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.StartChangeSet.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.StartChangeSet.post>[0]
        options?: Parameters<typeof client.StartChangeSet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.StartChangeSet.post>[0]
            options?: Parameters<typeof client.StartChangeSet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.StartChangeSet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagResourceKey() {
  return ['TagResource', '/TagResource', 'POST'] as const
}

export function usePostTagResource<
  TError = Exclude<Awaited<ReturnType<typeof client.TagResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.TagResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.TagResource.post>[0]
      options?: Parameters<typeof client.TagResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.TagResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.TagResource.post>[0]
        options?: Parameters<typeof client.TagResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.TagResource.post>[0]
            options?: Parameters<typeof client.TagResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.TagResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUntagResourceKey() {
  return ['UntagResource', '/UntagResource', 'POST'] as const
}

export function usePostUntagResource<
  TError = Exclude<Awaited<ReturnType<typeof client.UntagResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UntagResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UntagResource.post>[0]
      options?: Parameters<typeof client.UntagResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.UntagResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UntagResource.post>[0]
        options?: Parameters<typeof client.UntagResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UntagResource.post>[0]
            options?: Parameters<typeof client.UntagResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UntagResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
