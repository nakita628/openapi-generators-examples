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

export function getMuseumHoursKey() {
  return ['museum-hours'] as const
}

export function getSpecialEventsKey() {
  return ['special-events'] as const
}

export function getTicketsKey() {
  return ['tickets'] as const
}

export function getMuseumHoursQueryKey(
  options?: Parameters<(typeof client)['museum-hours']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['museum-hours', '/museum-hours', keyArgs] as const
}

export function getMuseumHoursQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['museum-hours']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['museum-hours']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['museum-hours']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['museum-hours']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMuseumHoursQueryKey>
  >({
    queryKey: getMuseumHoursQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['museum-hours'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMuseumHours<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['museum-hours']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['museum-hours']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['museum-hours']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMuseumHoursQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['museum-hours']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMuseumHoursQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMuseumHours<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['museum-hours']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['museum-hours']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['museum-hours']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMuseumHoursQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['museum-hours']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMuseumHoursQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSpecialEventsQueryKey(
  options?: Parameters<(typeof client)['special-events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['special-events', '/special-events', keyArgs] as const
}

export function getSpecialEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['special-events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['special-events']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['special-events']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['special-events']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpecialEventsQueryKey>
  >({
    queryKey: getSpecialEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['special-events'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSpecialEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['special-events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['special-events']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['special-events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpecialEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['special-events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSpecialEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSpecialEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['special-events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['special-events']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['special-events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpecialEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['special-events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSpecialEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSpecialEventsMutationKey() {
  return ['special-events', '/special-events', 'POST'] as const
}

export function getPostSpecialEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['special-events']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['special-events']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['special-events']['post']>[0]
      options?: Parameters<(typeof client)['special-events']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpecialEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['special-events'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpecialEvents<
  TError = Exclude<Awaited<ReturnType<(typeof client)['special-events']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['special-events']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['special-events']['post']>[0]
          options?: Parameters<(typeof client)['special-events']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpecialEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpecialEventsEventIdQueryKey(
  params: Parameters<(typeof client)['special-events']>[0],
) {
  return ['special-events', '/special-events/{eventId}', params] as const
}

export function getSpecialEventsEventIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['special-events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['special-events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['special-events']>[0],
  options?: Parameters<ReturnType<(typeof client)['special-events']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['special-events']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpecialEventsEventIdQueryKey>
  >({
    queryKey: getSpecialEventsEventIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['special-events'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSpecialEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['special-events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['special-events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['special-events']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['special-events']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpecialEventsEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['special-events']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSpecialEventsEventIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSpecialEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['special-events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['special-events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['special-events']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['special-events']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpecialEventsEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['special-events']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSpecialEventsEventIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSpecialEventsEventIdMutationKey() {
  return ['special-events', '/special-events/{eventId}', 'DELETE'] as const
}

export function getDeleteSpecialEventsEventIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['special-events']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['special-events']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['special-events']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['special-events']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['special-events']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpecialEventsEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['special-events'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpecialEventsEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['special-events']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['special-events']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['special-events']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['special-events']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['special-events']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpecialEventsEventIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpecialEventsEventIdMutationKey() {
  return ['special-events', '/special-events/{eventId}', 'PATCH'] as const
}

export function getPatchSpecialEventsEventIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['special-events']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['special-events']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['special-events']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['special-events']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['special-events']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpecialEventsEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['special-events'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpecialEventsEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['special-events']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['special-events']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['special-events']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['special-events']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['special-events']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpecialEventsEventIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTicketsMutationKey() {
  return ['tickets', '/tickets', 'POST'] as const
}

export function getPostTicketsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tickets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tickets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tickets.post>[0]
      options?: Parameters<typeof client.tickets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTicketsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tickets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTickets<
  TError = Exclude<Awaited<ReturnType<typeof client.tickets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tickets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tickets.post>[0]
          options?: Parameters<typeof client.tickets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTicketsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTicketsTicketIdQrQueryKey(params: Parameters<typeof client.tickets>[0]) {
  return ['tickets', '/tickets/{ticketId}/qr', params] as const
}

export function getTicketsTicketIdQrQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['qr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['qr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tickets>[0],
  options?: Parameters<ReturnType<typeof client.tickets>['qr']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tickets>['qr']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTicketsTicketIdQrQueryKey>
  >({
    queryKey: getTicketsTicketIdQrQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tickets(params)
        .qr.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTicketsTicketIdQr<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['qr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['qr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tickets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tickets>['qr']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTicketsTicketIdQrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tickets>['qr']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTicketsTicketIdQrQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTicketsTicketIdQr<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['qr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['qr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tickets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tickets>['qr']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTicketsTicketIdQrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tickets>['qr']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTicketsTicketIdQrQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
