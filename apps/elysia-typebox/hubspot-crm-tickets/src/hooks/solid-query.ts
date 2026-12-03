import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmObjects202609TicketsQueryKey(
  options?: Parameters<(typeof client.crm.objects)['2026-09']['tickets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/objects/2026-09/tickets', keyArgs] as const
}

export function getCrmObjects202609TicketsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.crm.objects)['2026-09']['tickets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmObjects202609TicketsQueryKey>
  >({
    queryKey: getCrmObjects202609TicketsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.objects['2026-09'].tickets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCrmObjects202609Tickets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrmObjects202609TicketsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.objects)['2026-09']['tickets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCrmObjects202609TicketsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCrmObjects202609TicketsMutationKey() {
  return ['crm', '/crm/objects/2026-09/tickets', 'POST'] as const
}

export function getPostCrmObjects202609TicketsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['tickets']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['tickets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609TicketsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].tickets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmObjects202609Tickets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.crm.objects)['2026-09']['tickets']['post']>[0]
            options?: Parameters<(typeof client.crm.objects)['2026-09']['tickets']['post']>[1]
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
    const mutationDefaults = getPostCrmObjects202609TicketsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCrmObjects202609TicketsBatchArchiveMutationKey() {
  return ['crm', '/crm/objects/2026-09/tickets/batch/archive', 'POST'] as const
}

export function getPostCrmObjects202609TicketsBatchArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['batch']['archive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['tickets']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['tickets']['batch']['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609TicketsBatchArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].tickets.batch.archive.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmObjects202609TicketsBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.crm.objects)['2026-09']['tickets']['batch']['archive']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['tickets']['batch']['archive']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['tickets']['batch']['archive']['post']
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
    const mutationDefaults = getPostCrmObjects202609TicketsBatchArchiveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCrmObjects202609TicketsBatchCreateMutationKey() {
  return ['crm', '/crm/objects/2026-09/tickets/batch/create', 'POST'] as const
}

export function getPostCrmObjects202609TicketsBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['batch']['create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['tickets']['batch']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['tickets']['batch']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609TicketsBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].tickets.batch.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmObjects202609TicketsBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.crm.objects)['2026-09']['tickets']['batch']['create']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['tickets']['batch']['create']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['tickets']['batch']['create']['post']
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
    const mutationDefaults = getPostCrmObjects202609TicketsBatchCreateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCrmObjects202609TicketsBatchReadMutationKey() {
  return ['crm', '/crm/objects/2026-09/tickets/batch/read', 'POST'] as const
}

export function getPostCrmObjects202609TicketsBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['batch']['read']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['tickets']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['tickets']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609TicketsBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].tickets.batch.read.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmObjects202609TicketsBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['batch']['read']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['tickets']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['tickets']['batch']['read']['post']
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
    const mutationDefaults = getPostCrmObjects202609TicketsBatchReadMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCrmObjects202609TicketsBatchUpdateMutationKey() {
  return ['crm', '/crm/objects/2026-09/tickets/batch/update', 'POST'] as const
}

export function getPostCrmObjects202609TicketsBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['batch']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['batch']['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['tickets']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['tickets']['batch']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609TicketsBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].tickets.batch.update.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmObjects202609TicketsBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['batch']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.crm.objects)['2026-09']['tickets']['batch']['update']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['tickets']['batch']['update']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['tickets']['batch']['update']['post']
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
    const mutationDefaults = getPostCrmObjects202609TicketsBatchUpdateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCrmObjects202609TicketsBatchUpsertMutationKey() {
  return ['crm', '/crm/objects/2026-09/tickets/batch/upsert', 'POST'] as const
}

export function getPostCrmObjects202609TicketsBatchUpsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['batch']['upsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['batch']['upsert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['tickets']['batch']['upsert']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['tickets']['batch']['upsert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609TicketsBatchUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].tickets.batch.upsert.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmObjects202609TicketsBatchUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['batch']['upsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.crm.objects)['2026-09']['tickets']['batch']['upsert']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['tickets']['batch']['upsert']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['tickets']['batch']['upsert']['post']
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
    const mutationDefaults = getPostCrmObjects202609TicketsBatchUpsertMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCrmObjects202609TicketsGdprDeleteMutationKey() {
  return ['crm', '/crm/objects/2026-09/tickets/gdpr-delete', 'POST'] as const
}

export function getPostCrmObjects202609TicketsGdprDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['gdpr-delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['gdpr-delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['tickets']['gdpr-delete']['post']>[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['tickets']['gdpr-delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609TicketsGdprDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].tickets['gdpr-delete'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmObjects202609TicketsGdprDelete<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['gdpr-delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['gdpr-delete']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.crm.objects)['2026-09']['tickets']['gdpr-delete']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['tickets']['gdpr-delete']['post']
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
    const mutationDefaults = getPostCrmObjects202609TicketsGdprDeleteMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCrmObjects202609TicketsMergeMutationKey() {
  return ['crm', '/crm/objects/2026-09/tickets/merge', 'POST'] as const
}

export function getPostCrmObjects202609TicketsMergeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['merge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['merge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['tickets']['merge']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['tickets']['merge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609TicketsMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].tickets.merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmObjects202609TicketsMerge<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['merge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['merge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.crm.objects)['2026-09']['tickets']['merge']['post']>[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['tickets']['merge']['post']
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
    const mutationDefaults = getPostCrmObjects202609TicketsMergeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCrmObjects202609TicketsSearchMutationKey() {
  return ['crm', '/crm/objects/2026-09/tickets/search', 'POST'] as const
}

export function getPostCrmObjects202609TicketsSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['tickets']['search']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['tickets']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609TicketsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].tickets.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmObjects202609TicketsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.objects)['2026-09']['tickets']['search']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.crm.objects)['2026-09']['tickets']['search']['post']>[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['tickets']['search']['post']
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
    const mutationDefaults = getPostCrmObjects202609TicketsSearchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCrmObjects202609TicketsTicketIdQueryKey(
  params: Parameters<(typeof client.crm.objects)['2026-09']['tickets']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/objects/2026-09/tickets/{ticketId}', params, keyArgs] as const
}

export function getCrmObjects202609TicketsTicketIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['tickets']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmObjects202609TicketsTicketIdQueryKey>
  >({
    queryKey: getCrmObjects202609TicketsTicketIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.objects['2026-09']
        .tickets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCrmObjects202609TicketsTicketId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']['tickets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrmObjects202609TicketsTicketIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmObjects202609TicketsTicketIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteCrmObjects202609TicketsTicketIdMutationKey() {
  return ['crm', '/crm/objects/2026-09/tickets/{ticketId}', 'DELETE'] as const
}

export function getDeleteCrmObjects202609TicketsTicketIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.objects)['2026-09']['tickets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmObjects202609TicketsTicketIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09']
        .tickets(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCrmObjects202609TicketsTicketId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']['tickets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['delete']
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
    const mutationDefaults = getDeleteCrmObjects202609TicketsTicketIdMutationOptions<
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

export function getPatchCrmObjects202609TicketsTicketIdMutationKey() {
  return ['crm', '/crm/objects/2026-09/tickets/{ticketId}', 'PATCH'] as const
}

export function getPatchCrmObjects202609TicketsTicketIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.objects)['2026-09']['tickets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['patch']>[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmObjects202609TicketsTicketIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09']
        .tickets(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchCrmObjects202609TicketsTicketId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']['tickets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['patch']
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
    const mutationDefaults = getPatchCrmObjects202609TicketsTicketIdMutationOptions<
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

export function getCrmObjects202609TicketsTicketIdAssociationsToObjectTypeQueryKey(
  params: Parameters<(typeof client.crm.objects)['2026-09']['tickets']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['associations']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['associations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm',
    '/crm/objects/2026-09/tickets/{ticketId}/associations/{toObjectType}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCrmObjects202609TicketsTicketIdAssociationsToObjectTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['associations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['associations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['tickets']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['associations']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['associations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['associations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmObjects202609TicketsTicketIdAssociationsToObjectTypeQueryKey>
  >({
    queryKey: getCrmObjects202609TicketsTicketIdAssociationsToObjectTypeQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.objects['2026-09']
        .tickets(params)
        .associations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCrmObjects202609TicketsTicketIdAssociationsToObjectType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['associations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['associations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']['tickets']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['associations']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['associations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrmObjects202609TicketsTicketIdAssociationsToObjectTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.crm.objects)['2026-09']['tickets']>['associations']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmObjects202609TicketsTicketIdAssociationsToObjectTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdMutationKey() {
  return [
    'crm',
    '/crm/objects/2026-09/{fromObjectType}/{fromObjectId}/associations/default/{toObjectType}/{toObjectId}',
    'PUT',
  ] as const
}

export function getPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.objects)['2026-09']>
            >['associations']['default']
          >
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
    >
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm.objects)['2026-09']>
              >['associations']['default']
            >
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
            ReturnType<
              ReturnType<(typeof client.crm.objects)['2026-09']>
            >['associations']['default']
          >
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.objects)['2026-09']>
            >['associations']['default']
          >
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'](params)(params2)
        .associations.default(params3)(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.objects)['2026-09']>
            >['associations']['default']
          >
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
    >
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
                    ReturnType<
                      ReturnType<(typeof client.crm.objects)['2026-09']>
                    >['associations']['default']
                  >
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
                  ReturnType<
                    ReturnType<(typeof client.crm.objects)['2026-09']>
                  >['associations']['default']
                >
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<(typeof client.crm.objects)['2026-09']>
                  >['associations']['default']
                >
              >['put']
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
      getPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdMutationOptions<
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

export function getPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationKey() {
  return [
    'crm',
    '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
    'PUT',
  ] as const
}

export function getPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
            >
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'](params)(params2)
        .associations(params3)(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
  >[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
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
                    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
                  >
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
                >
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
                >
              >['put']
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
      getPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationOptions<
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

export function getDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationKey() {
  return [
    'crm',
    '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
    'DELETE',
  ] as const
}

export function getDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
            >
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'](params)(params2)
        .associations(params3)(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
  >[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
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
                    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
                  >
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
                  ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
                >
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
                >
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
      getDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationOptions<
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
