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

export function getIssueTrackingKey() {
  return ['issue-tracking'] as const
}

export function getIssueTrackingCollectionsQueryKey(
  options: Parameters<(typeof client)['issue-tracking']['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['issue-tracking', '/issue-tracking/collections', keyArgs] as const
}

export function getIssueTrackingCollectionsQueryOptions(
  options: Parameters<(typeof client)['issue-tracking']['collections']['get']>[0],
) {
  return {
    queryKey: getIssueTrackingCollectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['issue-tracking'].collections.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIssueTrackingCollections<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['issue-tracking']['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['issue-tracking']['collections']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['issue-tracking']['collections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['issue-tracking']['collections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIssueTrackingCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['issue-tracking']['collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIssueTrackingCollectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['issue-tracking'].collections.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIssueTrackingCollectionsCollectionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  options: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getIssueTrackingCollectionsCollectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  options: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>[0],
) {
  return {
    queryKey: computed(() => getIssueTrackingCollectionsCollectionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['issue-tracking']
        .collections(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIssueTrackingCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIssueTrackingCollectionsCollectionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getIssueTrackingCollectionsCollectionIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['issue-tracking']
          .collections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIssueTrackingCollectionsCollectionIdTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  options: Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/tags',
    toValue(params),
    keyArgs,
  ] as const
}

export function getIssueTrackingCollectionsCollectionIdTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  options: Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getIssueTrackingCollectionsCollectionIdTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['issue-tracking']
        .collections(toValue(params))
        .tags.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIssueTrackingCollectionsCollectionIdTags<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIssueTrackingCollectionsCollectionIdTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getIssueTrackingCollectionsCollectionIdTagsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['issue-tracking']
          .collections(toValue(params))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIssueTrackingCollectionsCollectionIdTicketsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  options: Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/tickets',
    toValue(params),
    keyArgs,
  ] as const
}

export function getIssueTrackingCollectionsCollectionIdTicketsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  options: Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getIssueTrackingCollectionsCollectionIdTicketsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['issue-tracking']
        .collections(toValue(params))
        .tickets.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIssueTrackingCollectionsCollectionIdTickets<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIssueTrackingCollectionsCollectionIdTicketsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getIssueTrackingCollectionsCollectionIdTicketsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['issue-tracking']
          .collections(toValue(params))
          .tickets.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostIssueTrackingCollectionsCollectionIdTicketsMutationKey() {
  return ['issue-tracking', '/issue-tracking/collections/{collection_id}/tickets', 'POST'] as const
}

export function getPostIssueTrackingCollectionsCollectionIdTicketsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIssueTrackingCollectionsCollectionIdTicketsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['issue-tracking']
        .collections(toValue(params))
        .tickets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIssueTrackingCollectionsCollectionIdTickets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['post']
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
  const mutationDefaults = getPostIssueTrackingCollectionsCollectionIdTicketsMutationOptions<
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

export function getIssueTrackingCollectionsCollectionIdTicketsTicketIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getIssueTrackingCollectionsCollectionIdTicketsTicketIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getIssueTrackingCollectionsCollectionIdTicketsTicketIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['issue-tracking']
        .collections(toValue(params))
        .tickets(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIssueTrackingCollectionsCollectionIdTicketsTicketId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getIssueTrackingCollectionsCollectionIdTicketsTicketIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getIssueTrackingCollectionsCollectionIdTicketsTicketIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['issue-tracking']
          .collections(toValue(params))
          .tickets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteIssueTrackingCollectionsCollectionIdTicketsTicketIdMutationKey() {
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}',
    'DELETE',
  ] as const
}

export function getDeleteIssueTrackingCollectionsCollectionIdTicketsTicketIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIssueTrackingCollectionsCollectionIdTicketsTicketIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['issue-tracking']
        .collections(toValue(params))
        .tickets(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteIssueTrackingCollectionsCollectionIdTicketsTicketIdMutationOptions<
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

export function getPatchIssueTrackingCollectionsCollectionIdTicketsTicketIdMutationKey() {
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}',
    'PATCH',
  ] as const
}

export function getPatchIssueTrackingCollectionsCollectionIdTicketsTicketIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIssueTrackingCollectionsCollectionIdTicketsTicketIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['issue-tracking']
        .collections(toValue(params))
        .tickets(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchIssueTrackingCollectionsCollectionIdTicketsTicketIdMutationOptions<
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

export function getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
    >['comments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['issue-tracking']
        .collections(toValue(params))
        .tickets(toValue(params2))
        .comments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIssueTrackingCollectionsCollectionIdTicketsTicketIdComments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
        >['comments']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
      >['comments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['issue-tracking']
          .collections(toValue(params))
          .tickets(toValue(params2))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsMutationKey() {
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}/comments',
    'POST',
  ] as const
}

export function getPostIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['issue-tracking']
        .collections(toValue(params))
        .tickets(toValue(params2))
        .comments.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsMutationOptions<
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

export function getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
      >['comments']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
      >['comments']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
      >['comments']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['issue-tracking']
        .collections(toValue(params))
        .tickets(toValue(params2))
        .comments(toValue(params3))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId<
  TData = Extract<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
      >['comments']
    >[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
        >['comments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['issue-tracking']
          .collections(toValue(params))
          .tickets(toValue(params2))
          .comments(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdMutationKey() {
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}/comments/{id}',
    'DELETE',
  ] as const
}

export function getDeleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
      >['comments']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['issue-tracking']
        .collections(toValue(params))
        .tickets(toValue(params2))
        .comments(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
      >['comments']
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
                    ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
                  >['comments']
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
    getDeleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdMutationOptions<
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

export function getPatchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdMutationKey() {
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}/comments/{id}',
    'PATCH',
  ] as const
}

export function getPatchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
      >['comments']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['issue-tracking']
        .collections(toValue(params))
        .tickets(toValue(params2))
        .comments(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
      >['comments']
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
                    ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
                  >['comments']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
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
    getPatchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdMutationOptions<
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

export function getIssueTrackingCollectionsCollectionIdUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  options: Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/users',
    toValue(params),
    keyArgs,
  ] as const
}

export function getIssueTrackingCollectionsCollectionIdUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  options: Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getIssueTrackingCollectionsCollectionIdUsersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['issue-tracking']
        .collections(toValue(params))
        .users.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIssueTrackingCollectionsCollectionIdUsers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIssueTrackingCollectionsCollectionIdUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getIssueTrackingCollectionsCollectionIdUsersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['issue-tracking']
          .collections(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIssueTrackingCollectionsCollectionIdUsersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'issue-tracking',
    '/issue-tracking/collections/{collection_id}/users/{id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getIssueTrackingCollectionsCollectionIdUsersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getIssueTrackingCollectionsCollectionIdUsersIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['issue-tracking']
        .collections(toValue(params))
        .users(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIssueTrackingCollectionsCollectionIdUsersId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['issue-tracking']['collections']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['issue-tracking']['collections']>['users']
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
                  ReturnType<(typeof client)['issue-tracking']['collections']>['users']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIssueTrackingCollectionsCollectionIdUsersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getIssueTrackingCollectionsCollectionIdUsersIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['issue-tracking']
          .collections(toValue(params))
          .users(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
