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

export function getMarketingKey() {
  return ['marketing'] as const
}

export function getMarketingMarketingEvents202609QueryKey(
  options?: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/marketing-events/2026-09', keyArgs] as const
}

export function getMarketingMarketingEvents202609QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingMarketingEvents202609QueryKey>
  >({
    queryKey: getMarketingMarketingEvents202609QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingMarketingEvents202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingMarketingEvents202609QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingMarketingEvents202609QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingMarketingEvents202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingMarketingEvents202609QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingMarketingEvents202609QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsQueryKey(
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

export function getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
        >['lists']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
    >['lists']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsQueryKey
    >
  >({
    queryKey:
      getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .associations(params)(params2)
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdLists<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
        >['lists']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
      >['lists']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdLists<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
        >['lists']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>
      >['lists']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdMutationKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/associations/{externalAccountId}/{externalEventId}/lists/{listId}',
    'PUT',
  ] as const
}

export function getPutMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .associations(params)(params2)
        .lists(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.marketing)['marketing-events']['2026-09']['associations']
                  >
                >['lists']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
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
    getPutMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdMutationOptions<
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

export function getDeleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdMutationKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/associations/{externalAccountId}/{externalEventId}/lists/{listId}',
    'DELETE',
  ] as const
}

export function getDeleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .associations(params)(params2)
        .lists(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.marketing)['marketing-events']['2026-09']['associations']
                  >
                >['lists']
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
    getDeleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdMutationOptions<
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

export function getMarketingMarketingEvents202609AssociationsMarketingEventIdListsQueryKey(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['associations']>[0],
) {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/associations/{marketingEventId}/lists',
    params,
  ] as const
}

export function getMarketingMarketingEvents202609AssociationsMarketingEventIdListsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['associations']
        >['lists']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      (typeof client.marketing)['marketing-events']['2026-09']['associations']
    >['lists']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getMarketingMarketingEvents202609AssociationsMarketingEventIdListsQueryKey>
  >({
    queryKey: getMarketingMarketingEvents202609AssociationsMarketingEventIdListsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .associations(params)
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingMarketingEvents202609AssociationsMarketingEventIdLists<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['associations']
        >['lists']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getMarketingMarketingEvents202609AssociationsMarketingEventIdListsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['associations']
      >['lists']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingMarketingEvents202609AssociationsMarketingEventIdListsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingMarketingEvents202609AssociationsMarketingEventIdLists<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['associations']
        >['lists']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getMarketingMarketingEvents202609AssociationsMarketingEventIdListsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['associations']
      >['lists']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingMarketingEvents202609AssociationsMarketingEventIdListsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdMutationKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/associations/{marketingEventId}/lists/{listId}',
    'PUT',
  ] as const
}

export function getPutMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['associations']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>['lists']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .associations(params)
        .lists(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['associations']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>['lists']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPutMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdMutationOptions<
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

export function getDeleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdMutationKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/associations/{marketingEventId}/lists/{listId}',
    'DELETE',
  ] as const
}

export function getDeleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['associations']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>['lists']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .associations(params)
        .lists(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['associations']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['associations']>['lists']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getDeleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdMutationOptions<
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

export function getPostMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreateMutationKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/attendance/{externalEventId}/{subscriberState}/create',
    'POST',
  ] as const
}

export function getPostMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreateMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .attendance(params)(params2)
        .create.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreateMutationOptions<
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

export function getPostMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreateMutationKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/attendance/{externalEventId}/{subscriberState}/email-create',
    'POST',
  ] as const
}

export function getPostMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreateMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .attendance(params)(params2)
        ['email-create'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['attendance']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreateMutationOptions<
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

export function getPostMarketingMarketingEvents202609BatchArchiveMutationKey() {
  return ['marketing', '/marketing/marketing-events/2026-09/batch/archive', 'POST'] as const
}

export function getPostMarketingMarketingEvents202609BatchArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['batch']['archive']['post']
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
          (typeof client.marketing)['marketing-events']['2026-09']['batch']['archive']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['batch']['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingMarketingEvents202609BatchArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events'][
        '2026-09'
      ].batch.archive.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['batch']['archive']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.marketing)['marketing-events']['2026-09']['batch']['archive']['post']
          >[0]
          options?: Parameters<
            (typeof client.marketing)['marketing-events']['2026-09']['batch']['archive']['post']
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
  const mutationDefaults = getPostMarketingMarketingEvents202609BatchArchiveMutationOptions<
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

export function getPostMarketingMarketingEvents202609BatchUpdateMutationKey() {
  return ['marketing', '/marketing/marketing-events/2026-09/batch/update', 'POST'] as const
}

export function getPostMarketingMarketingEvents202609BatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['batch']['update']['post']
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
          (typeof client.marketing)['marketing-events']['2026-09']['batch']['update']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['batch']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingMarketingEvents202609BatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events'][
        '2026-09'
      ].batch.update.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['batch']['update']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.marketing)['marketing-events']['2026-09']['batch']['update']['post']
          >[0]
          options?: Parameters<
            (typeof client.marketing)['marketing-events']['2026-09']['batch']['update']['post']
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
  const mutationDefaults = getPostMarketingMarketingEvents202609BatchUpdateMutationOptions<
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

export function getPostMarketingMarketingEvents202609EventsMutationKey() {
  return ['marketing', '/marketing/marketing-events/2026-09/events', 'POST'] as const
}

export function getPostMarketingMarketingEvents202609EventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['post']
      >[0]
      options?: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingMarketingEvents202609EventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09'].events.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingMarketingEvents202609Events<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.marketing)['marketing-events']['2026-09']['events']['post']
          >[0]
          options?: Parameters<
            (typeof client.marketing)['marketing-events']['2026-09']['events']['post']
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
  const mutationDefaults = getPostMarketingMarketingEvents202609EventsMutationOptions<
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

export function getPostMarketingMarketingEvents202609EventsDeleteMutationKey() {
  return ['marketing', '/marketing/marketing-events/2026-09/events/delete', 'POST'] as const
}

export function getPostMarketingMarketingEvents202609EventsDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['delete']['post']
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
          (typeof client.marketing)['marketing-events']['2026-09']['events']['delete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['delete']['post']
      >[0]
      options?: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingMarketingEvents202609EventsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events'][
        '2026-09'
      ].events.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['events']['delete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.marketing)['marketing-events']['2026-09']['events']['delete']['post']
          >[0]
          options?: Parameters<
            (typeof client.marketing)['marketing-events']['2026-09']['events']['delete']['post']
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
  const mutationDefaults = getPostMarketingMarketingEvents202609EventsDeleteMutationOptions<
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

export function getMarketingMarketingEvents202609EventsSearchQueryKey(
  options: Parameters<
    (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/marketing-events/2026-09/events/search', keyArgs] as const
}

export function getMarketingMarketingEvents202609EventsSearchQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingMarketingEvents202609EventsSearchQueryKey>
  >({
    queryKey: getMarketingMarketingEvents202609EventsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing['marketing-events'][
        '2026-09'
      ].events.search.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingMarketingEvents202609EventsSearch<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingMarketingEvents202609EventsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMarketingMarketingEvents202609EventsSearchQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingMarketingEvents202609EventsSearch<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingMarketingEvents202609EventsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.marketing)['marketing-events']['2026-09']['events']['search']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMarketingMarketingEvents202609EventsSearchQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMarketingMarketingEvents202609EventsUpsertMutationKey() {
  return ['marketing', '/marketing/marketing-events/2026-09/events/upsert', 'POST'] as const
}

export function getPostMarketingMarketingEvents202609EventsUpsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['upsert']['post']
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
          (typeof client.marketing)['marketing-events']['2026-09']['events']['upsert']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['upsert']['post']
      >[0]
      options?: Parameters<
        (typeof client.marketing)['marketing-events']['2026-09']['events']['upsert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingMarketingEvents202609EventsUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events'][
        '2026-09'
      ].events.upsert.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.marketing)['marketing-events']['2026-09']['events']['upsert']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.marketing)['marketing-events']['2026-09']['events']['upsert']['post']
          >[0]
          options?: Parameters<
            (typeof client.marketing)['marketing-events']['2026-09']['events']['upsert']['post']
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
  const mutationDefaults = getPostMarketingMarketingEvents202609EventsUpsertMutationOptions<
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

export function getMarketingMarketingEvents202609EventsExternalEventIdQueryKey(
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

export function getMarketingMarketingEvents202609EventsExternalEventIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingMarketingEvents202609EventsExternalEventIdQueryKey>
  >({
    queryKey: getMarketingMarketingEvents202609EventsExternalEventIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .events(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingMarketingEvents202609EventsExternalEventId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingMarketingEvents202609EventsExternalEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMarketingMarketingEvents202609EventsExternalEventIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingMarketingEvents202609EventsExternalEventId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingMarketingEvents202609EventsExternalEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMarketingMarketingEvents202609EventsExternalEventIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMarketingMarketingEvents202609EventsExternalEventIdMutationKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/events/{externalEventId}',
    'PUT',
  ] as const
}

export function getPutMarketingMarketingEvents202609EventsExternalEventIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMarketingMarketingEvents202609EventsExternalEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .events(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['put']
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
  const mutationDefaults = getPutMarketingMarketingEvents202609EventsExternalEventIdMutationOptions<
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

export function getDeleteMarketingMarketingEvents202609EventsExternalEventIdMutationKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/events/{externalEventId}',
    'DELETE',
  ] as const
}

export function getDeleteMarketingMarketingEvents202609EventsExternalEventIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMarketingMarketingEvents202609EventsExternalEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .events(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.marketing)['marketing-events']['2026-09']['events']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['delete']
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
    getDeleteMarketingMarketingEvents202609EventsExternalEventIdMutationOptions<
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

export function getPatchMarketingMarketingEvents202609EventsExternalEventIdMutationKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/events/{externalEventId}',
    'PATCH',
  ] as const
}

export function getPatchMarketingMarketingEvents202609EventsExternalEventIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['patch']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMarketingMarketingEvents202609EventsExternalEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .events(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.marketing)['marketing-events']['2026-09']['events']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['patch']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>['patch']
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
    getPatchMarketingMarketingEvents202609EventsExternalEventIdMutationOptions<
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

export function getPostMarketingMarketingEvents202609EventsExternalEventIdCancelMutationKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/events/{externalEventId}/cancel',
    'POST',
  ] as const
}

export function getPostMarketingMarketingEvents202609EventsExternalEventIdCancelMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingMarketingEvents202609EventsExternalEventIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .events(params)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostMarketingMarketingEvents202609EventsExternalEventIdCancelMutationOptions<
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

export function getPostMarketingMarketingEvents202609EventsExternalEventIdCompleteMutationKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/events/{externalEventId}/complete',
    'POST',
  ] as const
}

export function getPostMarketingMarketingEvents202609EventsExternalEventIdCompleteMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingMarketingEvents202609EventsExternalEventIdCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .events(params)
        .complete.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostMarketingMarketingEvents202609EventsExternalEventIdCompleteMutationOptions<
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

export function getPostMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsertMutationKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/events/{externalEventId}/{subscriberState}/email-upsert',
    'POST',
  ] as const
}

export function getPostMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsertMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .events(params)(params2)
        ['email-upsert'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsertMutationOptions<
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

export function getPostMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsertMutationKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/events/{externalEventId}/{subscriberState}/upsert',
    'POST',
  ] as const
}

export function getPostMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsertMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .events(params)(params2)
        .upsert.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['events']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['events']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsertMutationOptions<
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

export function getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownQueryKey(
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

export function getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['participations']['contacts']
        >['breakdown']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      (typeof client.marketing)['marketing-events']['2026-09']['participations']['contacts']
    >['breakdown']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownQueryKey
    >
  >({
    queryKey:
      getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownQueryKey(
        params,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09'].participations
        .contacts(params)
        .breakdown.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdown<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['participations']['contacts']
        >['breakdown']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['participations']['contacts']
      >['breakdown']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdown<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['participations']['contacts']
        >['breakdown']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['participations']['contacts']
      >['breakdown']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdQueryKey(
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

export function getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdQueryKey
    >
  >({
    queryKey:
      getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .participations(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.marketing)['marketing-events']['2026-09']['participations']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.marketing)['marketing-events']['2026-09']['participations']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownQueryKey(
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

export function getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
        >['breakdown']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
    >['breakdown']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownQueryKey
    >
  >({
    queryKey:
      getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .participations(params)(params2)
        .breakdown.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdown<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
        >['breakdown']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.marketing)['marketing-events']['2026-09']['participations']
                >
              >['breakdown']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
      >['breakdown']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdown<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
        >['breakdown']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.marketing)['marketing-events']['2026-09']['participations']
                >
              >['breakdown']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>
      >['breakdown']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMarketingMarketingEvents202609ParticipationsMarketingEventIdQueryKey(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']['participations']>[0],
) {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/participations/{marketingEventId}',
    params,
  ] as const
}

export function getMarketingMarketingEvents202609ParticipationsMarketingEventIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['participations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getMarketingMarketingEvents202609ParticipationsMarketingEventIdQueryKey>
  >({
    queryKey: getMarketingMarketingEvents202609ParticipationsMarketingEventIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .participations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingMarketingEvents202609ParticipationsMarketingEventId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['participations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMarketingMarketingEvents202609ParticipationsMarketingEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingMarketingEvents202609ParticipationsMarketingEventIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingMarketingEvents202609ParticipationsMarketingEventId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['participations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMarketingMarketingEvents202609ParticipationsMarketingEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']['participations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingMarketingEvents202609ParticipationsMarketingEventIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownQueryKey(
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

export function getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['participations']
        >['breakdown']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      (typeof client.marketing)['marketing-events']['2026-09']['participations']
    >['breakdown']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownQueryKey
    >
  >({
    queryKey: getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing['marketing-events']['2026-09']
        .participations(params)
        .breakdown.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdown<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['participations']
        >['breakdown']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['participations']
      >['breakdown']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdown<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing)['marketing-events']['2026-09']['participations']
        >['breakdown']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.marketing)['marketing-events']['2026-09']['participations']
      >['breakdown']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMarketingMarketingEvents202609AppIdSettingsQueryKey(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
) {
  return ['marketing', '/marketing/marketing-events/2026-09/{appId}/settings', params] as const
}

export function getMarketingMarketingEvents202609AppIdSettingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingMarketingEvents202609AppIdSettingsQueryKey>
  >({
    queryKey: getMarketingMarketingEvents202609AppIdSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing['marketing-events']
        ['2026-09'](params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingMarketingEvents202609AppIdSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.marketing)['marketing-events']['2026-09']
              >['settings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingMarketingEvents202609AppIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingMarketingEvents202609AppIdSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingMarketingEvents202609AppIdSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.marketing)['marketing-events']['2026-09']
              >['settings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingMarketingEvents202609AppIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingMarketingEvents202609AppIdSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMarketingMarketingEvents202609AppIdSettingsMutationKey() {
  return ['marketing', '/marketing/marketing-events/2026-09/{appId}/settings', 'POST'] as const
}

export function getPostMarketingMarketingEvents202609AppIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingMarketingEvents202609AppIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']
        ['2026-09'](params)
        .settings.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.marketing)['marketing-events']['2026-09']
              >['settings']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['settings']['post']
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
  const mutationDefaults = getPostMarketingMarketingEvents202609AppIdSettingsMutationOptions<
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

export function getMarketingMarketingEvents202609ExternalEventIdIdentifiersQueryKey(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
) {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/{externalEventId}/identifiers',
    params,
  ] as const
}

export function getMarketingMarketingEvents202609ExternalEventIdIdentifiersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['identifiers']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['identifiers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['identifiers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingMarketingEvents202609ExternalEventIdIdentifiersQueryKey>
  >({
    queryKey: getMarketingMarketingEvents202609ExternalEventIdIdentifiersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing['marketing-events']
        ['2026-09'](params)
        .identifiers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingMarketingEvents202609ExternalEventIdIdentifiers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['identifiers']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMarketingMarketingEvents202609ExternalEventIdIdentifiersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['identifiers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingMarketingEvents202609ExternalEventIdIdentifiersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingMarketingEvents202609ExternalEventIdIdentifiers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['identifiers']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMarketingMarketingEvents202609ExternalEventIdIdentifiersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['identifiers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingMarketingEvents202609ExternalEventIdIdentifiersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMarketingMarketingEvents202609ObjectIdQueryKey(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
) {
  return ['marketing', '/marketing/marketing-events/2026-09/{objectId}', params] as const
}

export function getMarketingMarketingEvents202609ObjectIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingMarketingEvents202609ObjectIdQueryKey>
  >({
    queryKey: getMarketingMarketingEvents202609ObjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing['marketing-events']
        ['2026-09'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingMarketingEvents202609ObjectId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingMarketingEvents202609ObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingMarketingEvents202609ObjectIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingMarketingEvents202609ObjectId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingMarketingEvents202609ObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingMarketingEvents202609ObjectIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMarketingMarketingEvents202609ObjectIdMutationKey() {
  return ['marketing', '/marketing/marketing-events/2026-09/{objectId}', 'DELETE'] as const
}

export function getDeleteMarketingMarketingEvents202609ObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMarketingMarketingEvents202609ObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']
        ['2026-09'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMarketingMarketingEvents202609ObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['delete']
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
  const mutationDefaults = getDeleteMarketingMarketingEvents202609ObjectIdMutationOptions<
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

export function getPatchMarketingMarketingEvents202609ObjectIdMutationKey() {
  return ['marketing', '/marketing/marketing-events/2026-09/{objectId}', 'PATCH'] as const
}

export function getPatchMarketingMarketingEvents202609ObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMarketingMarketingEvents202609ObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']
        ['2026-09'](params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMarketingMarketingEvents202609ObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['patch']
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
  const mutationDefaults = getPatchMarketingMarketingEvents202609ObjectIdMutationOptions<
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

export function getPostMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreateMutationKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/{objectId}/attendance/{subscriberState}/create',
    'POST',
  ] as const
}

export function getPostMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreateMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']
        ['2026-09'](params)
        .attendance(params2)
        .create.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreateMutationOptions<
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

export function getPostMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreateMutationKey() {
  return [
    'marketing',
    '/marketing/marketing-events/2026-09/{objectId}/attendance/{subscriberState}/email-create',
    'POST',
  ] as const
}

export function getPostMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreateMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing['marketing-events']
        ['2026-09'](params)
        .attendance(params2)
        ['email-create'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing)['marketing-events']['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing)['marketing-events']['2026-09']>['attendance']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreateMutationOptions<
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
