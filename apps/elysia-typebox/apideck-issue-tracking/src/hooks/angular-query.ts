import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function getIssueTrackingCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['issue-tracking']['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['issue-tracking']['collections']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['issue-tracking']['collections']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['issue-tracking']['collections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIssueTrackingCollectionsQueryKey>
  >({
    queryKey: getIssueTrackingCollectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['issue-tracking'].collections.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectIssueTrackingCollections<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['issue-tracking']['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['issue-tracking']['collections']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['issue-tracking']['collections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIssueTrackingCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['issue-tracking']['collections']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getIssueTrackingCollectionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getIssueTrackingCollectionsCollectionIdQueryKey(
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['issue-tracking', '/issue-tracking/collections/{collection_id}', params, keyArgs] as const
}

export function getIssueTrackingCollectionsCollectionIdQueryOptions<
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
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIssueTrackingCollectionsCollectionIdQueryKey>
  >({
    queryKey: getIssueTrackingCollectionsCollectionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['issue-tracking']
        .collections(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectIssueTrackingCollectionsCollectionId<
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
  params: () => Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIssueTrackingCollectionsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getIssueTrackingCollectionsCollectionIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getIssueTrackingCollectionsCollectionIdTagsQueryKey(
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

export function getIssueTrackingCollectionsCollectionIdTagsQueryOptions<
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
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIssueTrackingCollectionsCollectionIdTagsQueryKey>
  >({
    queryKey: getIssueTrackingCollectionsCollectionIdTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['issue-tracking']
        .collections(params)
        .tags.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectIssueTrackingCollectionsCollectionIdTags<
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
  params: () => Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIssueTrackingCollectionsCollectionIdTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['issue-tracking']['collections']>['tags']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getIssueTrackingCollectionsCollectionIdTagsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getIssueTrackingCollectionsCollectionIdTicketsQueryKey(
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

export function getIssueTrackingCollectionsCollectionIdTicketsQueryOptions<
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
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIssueTrackingCollectionsCollectionIdTicketsQueryKey>
  >({
    queryKey: getIssueTrackingCollectionsCollectionIdTicketsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['issue-tracking']
        .collections(params)
        .tickets.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectIssueTrackingCollectionsCollectionIdTickets<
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
  params: () => Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getIssueTrackingCollectionsCollectionIdTicketsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getIssueTrackingCollectionsCollectionIdTicketsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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
>(params: Parameters<(typeof client)['issue-tracking']['collections']>[0]) {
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
        .collections(params)
        .tickets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostIssueTrackingCollectionsCollectionIdTickets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIssueTrackingCollectionsCollectionIdTicketsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getIssueTrackingCollectionsCollectionIdTicketsTicketIdQueryKey(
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

export function getIssueTrackingCollectionsCollectionIdTicketsTicketIdQueryOptions<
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
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIssueTrackingCollectionsCollectionIdTicketsTicketIdQueryKey>
  >({
    queryKey: getIssueTrackingCollectionsCollectionIdTicketsTicketIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['issue-tracking']
        .collections(params)
        .tickets(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectIssueTrackingCollectionsCollectionIdTicketsTicketId<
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
  params: () => Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
  >[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getIssueTrackingCollectionsCollectionIdTicketsTicketIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getIssueTrackingCollectionsCollectionIdTicketsTicketIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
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
        .collections(params)
        .tickets(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteIssueTrackingCollectionsCollectionIdTicketsTicketId<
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
  params: () => Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteIssueTrackingCollectionsCollectionIdTicketsTicketIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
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
        .collections(params)
        .tickets(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchIssueTrackingCollectionsCollectionIdTicketsTicketId<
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
  params: () => Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchIssueTrackingCollectionsCollectionIdTicketsTicketIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsQueryKey(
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

export function getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsQueryOptions<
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
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
    >['comments']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsQueryKey>
  >({
    queryKey: getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['issue-tracking']
        .collections(params)
        .tickets(params2)
        .comments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectIssueTrackingCollectionsCollectionIdTicketsTicketIdComments<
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
  params: () => Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
  >[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
      >['comments']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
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
        .collections(params)
        .tickets(params2)
        .comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostIssueTrackingCollectionsCollectionIdTicketsTicketIdComments<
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
  params: () => Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdQueryKey(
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

export function getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdQueryOptions<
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
  return queryOptions<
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
    ReturnType<typeof getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdQueryKey>
  >({
    queryKey: getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['issue-tracking']
        .collections(params)
        .tickets(params2)
        .comments(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId<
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
  params: () => Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['comments']
  >[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdQueryKey>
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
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
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['comments']
  >[0],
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
        .collections(params)
        .tickets(params2)
        .comments(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId<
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
  params: () => Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['comments']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['comments']
  >[0],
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
        .collections(params)
        .tickets(params2)
        .comments(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId<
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
  params: () => Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['tickets']>['comments']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getIssueTrackingCollectionsCollectionIdUsersQueryKey(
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

export function getIssueTrackingCollectionsCollectionIdUsersQueryOptions<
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
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIssueTrackingCollectionsCollectionIdUsersQueryKey>
  >({
    queryKey: getIssueTrackingCollectionsCollectionIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['issue-tracking']
        .collections(params)
        .users.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectIssueTrackingCollectionsCollectionIdUsers<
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
  params: () => Parameters<(typeof client)['issue-tracking']['collections']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIssueTrackingCollectionsCollectionIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['issue-tracking']['collections']>['users']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getIssueTrackingCollectionsCollectionIdUsersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getIssueTrackingCollectionsCollectionIdUsersIdQueryKey(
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

export function getIssueTrackingCollectionsCollectionIdUsersIdQueryOptions<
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
  params: Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: Parameters<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIssueTrackingCollectionsCollectionIdUsersIdQueryKey>
  >({
    queryKey: getIssueTrackingCollectionsCollectionIdUsersIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['issue-tracking']
        .collections(params)
        .users(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectIssueTrackingCollectionsCollectionIdUsersId<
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
  params: () => Parameters<(typeof client)['issue-tracking']['collections']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['issue-tracking']['collections']>['users']
  >[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getIssueTrackingCollectionsCollectionIdUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['issue-tracking']['collections']>['users']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getIssueTrackingCollectionsCollectionIdUsersIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}
