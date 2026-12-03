import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getIssueTrackingKey() {
  return ['issue-tracking'] as const
}

export function getGetIssueTrackingCollectionsKey(
  options: Parameters<(typeof client)['issue-tracking']['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['issue-tracking', '/issue-tracking/collections', keyArgs] as const
}

export function useGetIssueTrackingCollections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['issue-tracking']['collections']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['issue-tracking']['collections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['issue-tracking']['collections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIssueTrackingCollectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['issue-tracking']['collections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['issue-tracking'].collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIssueTrackingCollections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['issue-tracking']['collections']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['issue-tracking']['collections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['issue-tracking']['collections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIssueTrackingCollectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['issue-tracking']['collections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['issue-tracking'].collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIssueTrackingCollectionsCollectionIdKey(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['issue-tracking', '/issue-tracking/collections/{collection_id}', params, keyArgs] as const
}

export function useGetIssueTrackingCollectionsCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIssueTrackingCollectionsCollectionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIssueTrackingCollectionsCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIssueTrackingCollectionsCollectionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIssueTrackingCollectionsCollectionIdTagsKey(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/tags',
    params,
    keyArgs,
  ] as const
}

export function useGetIssueTrackingCollectionsCollectionIdTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIssueTrackingCollectionsCollectionIdTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIssueTrackingCollectionsCollectionIdTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIssueTrackingCollectionsCollectionIdTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIssueTrackingCollectionsCollectionIdTicketsKey(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/tickets',
    params,
    keyArgs,
  ] as const
}

export function useGetIssueTrackingCollectionsCollectionIdTickets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIssueTrackingCollectionsCollectionIdTicketsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .tickets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIssueTrackingCollectionsCollectionIdTickets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIssueTrackingCollectionsCollectionIdTicketsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .tickets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIssueTrackingCollectionsCollectionIdTicketsKey() {
  return ['issue-tracking', '/issue-tracking/collections/{collection_id}/tickets', 'POST'] as const
}

export function usePostIssueTrackingCollectionsCollectionIdTickets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIssueTrackingCollectionsCollectionIdTicketsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['post']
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
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .tickets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIssueTrackingCollectionsCollectionIdTicketsTicketIdKey(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetIssueTrackingCollectionsCollectionIdTicketsTicketId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIssueTrackingCollectionsCollectionIdTicketsTicketIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .tickets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIssueTrackingCollectionsCollectionIdTicketsTicketId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIssueTrackingCollectionsCollectionIdTicketsTicketIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .tickets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteIssueTrackingCollectionsCollectionIdTicketsTicketIdKey() {
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}',
    'DELETE',
  ] as const
}

export function useDeleteIssueTrackingCollectionsCollectionIdTicketsTicketId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIssueTrackingCollectionsCollectionIdTicketsTicketIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
          >['delete']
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
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .tickets(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIssueTrackingCollectionsCollectionIdTicketsTicketIdKey() {
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}',
    'PATCH',
  ] as const
}

export function usePatchIssueTrackingCollectionsCollectionIdTicketsTicketId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
          >['patch']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIssueTrackingCollectionsCollectionIdTicketsTicketIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
          >['patch']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
          >['patch']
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
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
              >['patch']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .tickets(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsKey(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
    >['comments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}/comments',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetIssueTrackingCollectionsCollectionIdTicketsTicketIdComments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
        >['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['comments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
      >['comments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['comments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .tickets(params2)
          .comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIssueTrackingCollectionsCollectionIdTicketsTicketIdComments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
        >['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['comments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
      >['comments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['comments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .tickets(params2)
          .comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsKey() {
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}/comments',
    'POST',
  ] as const
}

export function usePostIssueTrackingCollectionsCollectionIdTicketsTicketIdComments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
        >['comments']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['comments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
          >['comments']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
          >['comments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['comments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
          >['comments']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
          >['comments']['post']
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
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
              >['comments']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
              >['comments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .tickets(params2)
          .comments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdKey(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['comments']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
      >['comments']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}/comments/{id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
          >['comments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['comments']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
              >['comments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
        >['comments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
              >['comments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .tickets(params2)
          .comments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
          >['comments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['comments']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
              >['comments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
        >['comments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
              >['comments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .tickets(params2)
          .comments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdKey() {
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}/comments/{id}',
    'DELETE',
  ] as const
}

export function useDeleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
          >['comments']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['comments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
              >['comments']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['comments']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['comments']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
              >['comments']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['comments']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['comments']
          >['delete']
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
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
                >['comments']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
                >['comments']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .tickets(params2)
          .comments(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdKey() {
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}/comments/{id}',
    'PATCH',
  ] as const
}

export function usePatchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
          >['comments']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['comments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
              >['comments']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['comments']
          >['patch']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['comments']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
              >['comments']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['comments']
          >['patch']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
            >['comments']
          >['patch']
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
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
                >['comments']
              >['patch']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
                >['comments']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .tickets(params2)
          .comments(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIssueTrackingCollectionsCollectionIdUsersKey(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/users',
    params,
    keyArgs,
  ] as const
}

export function useGetIssueTrackingCollectionsCollectionIdUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIssueTrackingCollectionsCollectionIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIssueTrackingCollectionsCollectionIdUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIssueTrackingCollectionsCollectionIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIssueTrackingCollectionsCollectionIdUsersIdKey(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/users/{id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetIssueTrackingCollectionsCollectionIdUsersId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIssueTrackingCollectionsCollectionIdUsersIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .users(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIssueTrackingCollectionsCollectionIdUsersId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIssueTrackingCollectionsCollectionIdUsersIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['issue-tracking']
          .collections(params)
          .users(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
