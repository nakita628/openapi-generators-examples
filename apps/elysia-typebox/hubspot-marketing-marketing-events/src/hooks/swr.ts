import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getMarketingKey() {
  return ['marketing'] as const
}

export function getGetMarketingMarketingEvents202609Key(
  options?: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/marketing-events/2026-09', keyArgs] as const
}

export function useGetMarketingMarketingEvents202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing['marketing-events']['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingMarketingEvents202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing['marketing-events']['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsKey(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['associations']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
  >[0],
) {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/associations/{externalAccountId}/{externalEventId}/lists',
    params,
    params2,
  ] as const
}

export function useGetMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdLists<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
        >['lists']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['associations']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
            >['lists']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
      >['lists']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsKey(
            params,
            params2,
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
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
            >['lists']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .associations(params)(params2)
          .lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdLists<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
        >['lists']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['associations']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
            >['lists']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
      >['lists']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsKey(
            params,
            params2,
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
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
            >['lists']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .associations(params)(params2)
          .lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/associations/{externalAccountId}/{externalEventId}/lists/{listId}',
    'PUT',
  ] as const
}

export function usePutMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
          >['lists']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['associations']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
    >['lists']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
              >['lists']
            >['put']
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
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
            >['lists']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
            >['lists']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
              >['lists']
            >['put']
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
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
            >['lists']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
            >['lists']
          >['put']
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
                  ReturnType<
                    (typeof client.marketing)['marketing-events']['2026-09']['associations']
                  >
                >['lists']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.marketing)['marketing-events']['2026-09']['associations']
                  >
                >['lists']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .associations(params)(params2)
          .lists(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/associations/{externalAccountId}/{externalEventId}/lists/{listId}',
    'DELETE',
  ] as const
}

export function useDeleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
          >['lists']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['associations']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
    >['lists']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
              >['lists']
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
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
            >['lists']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
            >['lists']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
              >['lists']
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
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
            >['lists']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
            >['lists']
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
                  ReturnType<
                    (typeof client.marketing)['marketing-events']['2026-09']['associations']
                  >
                >['lists']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.marketing)['marketing-events']['2026-09']['associations']
                  >
                >['lists']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .associations(params)(params2)
          .lists(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingMarketingEvents202609AssociationsMarketingEventIdListsKey(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['associations']>[0],
) {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/associations/{marketingEventId}/lists',
    params,
  ] as const
}

export function useGetMarketingMarketingEvents202609AssociationsMarketingEventIdLists<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['associations']
        >['lists']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['associations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['associations']
            >['lists']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['associations']
      >['lists']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609AssociationsMarketingEventIdListsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['associations']
            >['lists']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .associations(params)
          .lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingMarketingEvents202609AssociationsMarketingEventIdLists<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['associations']
        >['lists']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['associations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['associations']
            >['lists']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['associations']
      >['lists']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609AssociationsMarketingEventIdListsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['associations']
            >['lists']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .associations(params)
          .lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/associations/{marketingEventId}/lists/{listId}',
    'PUT',
  ] as const
}

export function usePutMarketingMarketingEvents202609AssociationsMarketingEventIdListsListId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.marketing)['marketing-events']['2026-09']['associations']
          >['lists']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['associations']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>['lists']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.marketing)['marketing-events']['2026-09']['associations']
              >['lists']
            >['put']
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
              (typeof client.marketing)['marketing-events']['2026-09']['associations']
            >['lists']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['associations']
            >['lists']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.marketing)['marketing-events']['2026-09']['associations']
              >['lists']
            >['put']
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
              (typeof client.marketing)['marketing-events']['2026-09']['associations']
            >['lists']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['associations']
            >['lists']
          >['put']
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
                  (typeof client.marketing)['marketing-events']['2026-09']['associations']
                >['lists']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.marketing)['marketing-events']['2026-09']['associations']
                >['lists']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .associations(params)
          .lists(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/associations/{marketingEventId}/lists/{listId}',
    'DELETE',
  ] as const
}

export function useDeleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.marketing)['marketing-events']['2026-09']['associations']
          >['lists']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['associations']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>['lists']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.marketing)['marketing-events']['2026-09']['associations']
              >['lists']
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
              (typeof client.marketing)['marketing-events']['2026-09']['associations']
            >['lists']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['associations']
            >['lists']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.marketing)['marketing-events']['2026-09']['associations']
              >['lists']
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
              (typeof client.marketing)['marketing-events']['2026-09']['associations']
            >['lists']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['associations']
            >['lists']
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
                  (typeof client.marketing)['marketing-events']['2026-09']['associations']
                >['lists']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.marketing)['marketing-events']['2026-09']['associations']
                >['lists']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .associations(params)
          .lists(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreateKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/attendance/{externalEventId}/{subscriberState}/create',
    'POST',
  ] as const
}

export function usePostMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
        >['create']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
            >['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
          >['create']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
          >['create']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
            >['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
          >['create']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
          >['create']['post']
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
                ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
              >['create']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
              >['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .attendance(params)(params2)
          .create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreateKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/attendance/{externalEventId}/{subscriberState}/email-create',
    'POST',
  ] as const
}

export function usePostMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
        >['email-create']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
            >['email-create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
          >['email-create']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
          >['email-create']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
            >['email-create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
          >['email-create']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
          >['email-create']['post']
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
                ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
              >['email-create']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
              >['email-create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .attendance(params)(params2)
          ['email-create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingMarketingEvents202609BatchArchiveKey() {
  return ['marketing', '/marketing/marketing-events/2026-09/batch/archive', 'POST'] as const
}

export function usePostMarketingMarketingEvents202609BatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['batch']['archive']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['batch']['archive']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['batch']['archive']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingMarketingEvents202609BatchArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.marketing)['marketing-events']['2026-09']['batch']['archive']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.marketing)['marketing-events']['2026-09']['batch']['archive']['post']
        >[0]
        options?: Parameters<
          (typeof client.marketing)['marketing-events']['2026-09']['batch']['archive']['post']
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
              (typeof client.marketing)['marketing-events']['2026-09']['batch']['archive']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing)['marketing-events']['2026-09']['batch']['archive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events'][
          '2026-09'
        ].batch.archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingMarketingEvents202609BatchUpdateKey() {
  return ['marketing', '/marketing/marketing-events/2026-09/batch/update', 'POST'] as const
}

export function usePostMarketingMarketingEvents202609BatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['batch']['update']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['batch']['update']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['batch']['update']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingMarketingEvents202609BatchUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.marketing)['marketing-events']['2026-09']['batch']['update']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.marketing)['marketing-events']['2026-09']['batch']['update']['post']
        >[0]
        options?: Parameters<
          (typeof client.marketing)['marketing-events']['2026-09']['batch']['update']['post']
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
              (typeof client.marketing)['marketing-events']['2026-09']['batch']['update']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing)['marketing-events']['2026-09']['batch']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events'][
          '2026-09'
        ].batch.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingMarketingEvents202609EventsKey() {
  return ['marketing', '/marketing/marketing-events/2026-09/events', 'POST'] as const
}

export function usePostMarketingMarketingEvents202609Events<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['post']
      >[0]
      options?: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingMarketingEvents202609EventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.marketing)['marketing-events']['2026-09']['events']['post']
        >[0]
        options?: Parameters<
          (typeof client.marketing)['marketing-events']['2026-09']['events']['post']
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
              (typeof client.marketing)['marketing-events']['2026-09']['events']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing)['marketing-events']['2026-09']['events']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']['2026-09'].events.post(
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

export function getPostMarketingMarketingEvents202609EventsDeleteKey() {
  return ['marketing', '/marketing/marketing-events/2026-09/events/delete', 'POST'] as const
}

export function usePostMarketingMarketingEvents202609EventsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['delete']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['events']['delete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['delete']['post']
      >[0]
      options?: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['delete']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingMarketingEvents202609EventsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.marketing)['marketing-events']['2026-09']['events']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.marketing)['marketing-events']['2026-09']['events']['delete']['post']
        >[0]
        options?: Parameters<
          (typeof client.marketing)['marketing-events']['2026-09']['events']['delete']['post']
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
              (typeof client.marketing)['marketing-events']['2026-09']['events']['delete']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing)['marketing-events']['2026-09']['events']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events'][
          '2026-09'
        ].events.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingMarketingEvents202609EventsSearchKey(
  options: Parameters<
    (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/marketing-events/2026-09/events/search', keyArgs] as const
}

export function useGetMarketingMarketingEvents202609EventsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609EventsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing['marketing-events']['2026-09'].events.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingMarketingEvents202609EventsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609EventsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing['marketing-events']['2026-09'].events.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarketingMarketingEvents202609EventsUpsertKey() {
  return ['marketing', '/marketing/marketing-events/2026-09/events/upsert', 'POST'] as const
}

export function usePostMarketingMarketingEvents202609EventsUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['upsert']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['events']['upsert']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['upsert']['post']
      >[0]
      options?: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['upsert']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingMarketingEvents202609EventsUpsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.marketing)['marketing-events']['2026-09']['events']['upsert']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.marketing)['marketing-events']['2026-09']['events']['upsert']['post']
        >[0]
        options?: Parameters<
          (typeof client.marketing)['marketing-events']['2026-09']['events']['upsert']['post']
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
              (typeof client.marketing)['marketing-events']['2026-09']['events']['upsert']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing)['marketing-events']['2026-09']['events']['upsert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events'][
          '2026-09'
        ].events.upsert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingMarketingEvents202609EventsExternalEventIdKey(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  options: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/events/{externalEventId}',
    params,
    keyArgs,
  ] as const
}

export function useGetMarketingMarketingEvents202609EventsExternalEventId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609EventsExternalEventIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .events(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingMarketingEvents202609EventsExternalEventId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609EventsExternalEventIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .events(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMarketingMarketingEvents202609EventsExternalEventIdKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/events/{externalEventId}',
    'PUT',
  ] as const
}

export function usePutMarketingMarketingEvents202609EventsExternalEventId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMarketingMarketingEvents202609EventsExternalEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['put']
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
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .events(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMarketingMarketingEvents202609EventsExternalEventIdKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/events/{externalEventId}',
    'DELETE',
  ] as const
}

export function useDeleteMarketingMarketingEvents202609EventsExternalEventId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMarketingMarketingEvents202609EventsExternalEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['delete']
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
                (typeof client.marketing)['marketing-events']['2026-09']['events']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.marketing)['marketing-events']['2026-09']['events']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .events(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMarketingMarketingEvents202609EventsExternalEventIdKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/events/{externalEventId}',
    'PATCH',
  ] as const
}

export function usePatchMarketingMarketingEvents202609EventsExternalEventId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['patch']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMarketingMarketingEvents202609EventsExternalEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['patch']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['patch']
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
                (typeof client.marketing)['marketing-events']['2026-09']['events']
              >['patch']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.marketing)['marketing-events']['2026-09']['events']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .events(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingMarketingEvents202609EventsExternalEventIdCancelKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/events/{externalEventId}/cancel',
    'POST',
  ] as const
}

export function usePostMarketingMarketingEvents202609EventsExternalEventIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['events']
        >['cancel']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['events']
            >['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.marketing)['marketing-events']['2026-09']['events']
          >['cancel']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.marketing)['marketing-events']['2026-09']['events']
          >['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingMarketingEvents202609EventsExternalEventIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['events']
            >['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.marketing)['marketing-events']['2026-09']['events']
          >['cancel']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.marketing)['marketing-events']['2026-09']['events']
          >['cancel']['post']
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
                (typeof client.marketing)['marketing-events']['2026-09']['events']
              >['cancel']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.marketing)['marketing-events']['2026-09']['events']
              >['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .events(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingMarketingEvents202609EventsExternalEventIdCompleteKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/events/{externalEventId}/complete',
    'POST',
  ] as const
}

export function usePostMarketingMarketingEvents202609EventsExternalEventIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['events']
        >['complete']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['events']
            >['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.marketing)['marketing-events']['2026-09']['events']
          >['complete']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.marketing)['marketing-events']['2026-09']['events']
          >['complete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostMarketingMarketingEvents202609EventsExternalEventIdCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['events']
            >['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.marketing)['marketing-events']['2026-09']['events']
          >['complete']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.marketing)['marketing-events']['2026-09']['events']
          >['complete']['post']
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
                (typeof client.marketing)['marketing-events']['2026-09']['events']
              >['complete']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.marketing)['marketing-events']['2026-09']['events']
              >['complete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .events(params)
          .complete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsertKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/events/{externalEventId}/{subscriberState}/email-upsert',
    'POST',
  ] as const
}

export function usePostMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
        >['email-upsert']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
            >['email-upsert']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
          >['email-upsert']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
          >['email-upsert']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
            >['email-upsert']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
          >['email-upsert']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
          >['email-upsert']['post']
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
                ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
              >['email-upsert']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
              >['email-upsert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .events(params)(params2)
          ['email-upsert'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsertKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/events/{externalEventId}/{subscriberState}/upsert',
    'POST',
  ] as const
}

export function usePostMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
        >['upsert']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
            >['upsert']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
          >['upsert']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
          >['upsert']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
            >['upsert']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
          >['upsert']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
          >['upsert']['post']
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
                ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
              >['upsert']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
              >['upsert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .events(params)(params2)
          .upsert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownKey(
  params: Parameters<
    (typeof client.marketing)['marketing-events']['2026-09']['participations']['contacts']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.marketing)['marketing-events']['2026-09']['participations']['contacts']
    >['breakdown']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/participations/contacts/{contactIdentifier}/breakdown',
    params,
    keyArgs,
  ] as const
}

export function useGetMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdown<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['participations']['contacts']
        >['breakdown']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.marketing)['marketing-events']['2026-09']['participations']['contacts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['participations']['contacts']
            >['breakdown']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['participations']['contacts']
      >['breakdown']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownKey(
            params,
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
              (typeof client.marketing)['marketing-events']['2026-09']['participations']['contacts']
            >['breakdown']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']['2026-09'].participations
          .contacts(params)
          .breakdown.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdown<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['participations']['contacts']
        >['breakdown']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.marketing)['marketing-events']['2026-09']['participations']['contacts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['participations']['contacts']
            >['breakdown']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['participations']['contacts']
      >['breakdown']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownKey(
            params,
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
              (typeof client.marketing)['marketing-events']['2026-09']['participations']['contacts']
            >['breakdown']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']['2026-09'].participations
          .contacts(params)
          .breakdown.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdKey(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['participations']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
  >[0],
) {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/participations/{externalAccountId}/{externalEventId}',
    params,
    params2,
  ] as const
}

export function useGetMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['participations']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdKey(
            params,
            params2,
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
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .participations(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['participations']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdKey(
            params,
            params2,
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
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .participations(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownKey(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['participations']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
    >['breakdown']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/participations/{externalAccountId}/{externalEventId}/breakdown',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdown<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
        >['breakdown']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['participations']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
            >['breakdown']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
      >['breakdown']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownKey(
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
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
            >['breakdown']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .participations(params)(params2)
          .breakdown.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdown<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
        >['breakdown']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['participations']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
            >['breakdown']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
      >['breakdown']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownKey(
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
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
            >['breakdown']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .participations(params)(params2)
          .breakdown.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingMarketingEvents202609ParticipationsMarketingEventIdKey(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['participations']>[0],
) {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/participations/{marketingEventId}',
    params,
  ] as const
}

export function useGetMarketingMarketingEvents202609ParticipationsMarketingEventId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['participations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['participations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['participations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609ParticipationsMarketingEventIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['participations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .participations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingMarketingEvents202609ParticipationsMarketingEventId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['participations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['participations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['participations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609ParticipationsMarketingEventIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['participations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .participations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownKey(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['participations']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.marketing)['marketing-events']['2026-09']['participations']
    >['breakdown']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/participations/{marketingEventId}/breakdown',
    params,
    keyArgs,
  ] as const
}

export function useGetMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdown<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['participations']
        >['breakdown']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['participations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['participations']
            >['breakdown']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['participations']
      >['breakdown']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownKey(
            params,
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
              (typeof client.marketing)['marketing-events']['2026-09']['participations']
            >['breakdown']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .participations(params)
          .breakdown.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdown<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['participations']
        >['breakdown']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['participations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['participations']
            >['breakdown']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['participations']
      >['breakdown']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownKey(
            params,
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
              (typeof client.marketing)['marketing-events']['2026-09']['participations']
            >['breakdown']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']['2026-09']
          .participations(params)
          .breakdown.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingMarketingEvents202609AppIdSettingsKey(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
) {
  return ['marketing', '/marketing/marketing-events/2026-09/{appId}/settings', params] as const
}

export function useGetMarketingMarketingEvents202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609AppIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']
          ['2026-09'](params)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingMarketingEvents202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609AppIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']
          ['2026-09'](params)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarketingMarketingEvents202609AppIdSettingsKey() {
  return ['marketing', '/marketing/marketing-events/2026-09/{appId}/settings', 'POST'] as const
}

export function usePostMarketingMarketingEvents202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingMarketingEvents202609AppIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['post']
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
                (typeof client.marketing)['marketing-events']['2026-09']
              >['settings']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.marketing)['marketing-events']['2026-09']
              >['settings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']
          ['2026-09'](params)
          .settings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingMarketingEvents202609ExternalEventIdIdentifiersKey(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
) {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/{externalEventId}/identifiers',
    params,
  ] as const
}

export function useGetMarketingMarketingEvents202609ExternalEventIdIdentifiers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['identifiers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']
            >['identifiers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['identifiers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609ExternalEventIdIdentifiersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']
            >['identifiers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']
          ['2026-09'](params)
          .identifiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingMarketingEvents202609ExternalEventIdIdentifiers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['identifiers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']
            >['identifiers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['identifiers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609ExternalEventIdIdentifiersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']
            >['identifiers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']
          ['2026-09'](params)
          .identifiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingMarketingEvents202609ObjectIdKey(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
) {
  return ['marketing', '/marketing/marketing-events/2026-09/{objectId}', params] as const
}

export function useGetMarketingMarketingEvents202609ObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609ObjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']
          ['2026-09'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingMarketingEvents202609ObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingMarketingEvents202609ObjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing['marketing-events']
          ['2026-09'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMarketingMarketingEvents202609ObjectIdKey() {
  return ['marketing', '/marketing/marketing-events/2026-09/{objectId}', 'DELETE'] as const
}

export function useDeleteMarketingMarketingEvents202609ObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMarketingMarketingEvents202609ObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['delete']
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
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']
          ['2026-09'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMarketingMarketingEvents202609ObjectIdKey() {
  return ['marketing', '/marketing/marketing-events/2026-09/{objectId}', 'PATCH'] as const
}

export function usePatchMarketingMarketingEvents202609ObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMarketingMarketingEvents202609ObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['patch']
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
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']
          ['2026-09'](params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreateKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/{objectId}/attendance/{subscriberState}/create',
    'POST',
  ] as const
}

export function usePostMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
        >['create']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
            >['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
          >['create']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
          >['create']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
            >['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
          >['create']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
          >['create']['post']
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
                ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
              >['create']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
              >['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']
          ['2026-09'](params)
          .attendance(params2)
          .create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreateKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/{objectId}/attendance/{subscriberState}/email-create',
    'POST',
  ] as const
}

export function usePostMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
        >['email-create']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
            >['email-create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
          >['email-create']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
          >['email-create']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
            >['email-create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
          >['email-create']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
          >['email-create']['post']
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
                ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
              >['email-create']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
              >['email-create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing['marketing-events']
          ['2026-09'](params)
          .attendance(params2)
          ['email-create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
