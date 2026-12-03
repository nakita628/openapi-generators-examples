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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1AbuseTicketsQueryKey(
  options?: Parameters<typeof client.v1.abuse.tickets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/abuse/tickets', keyArgs] as const
}

export function getV1AbuseTicketsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.abuse.tickets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.abuse.tickets.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.abuse.tickets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.abuse.tickets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AbuseTicketsQueryKey>
  >({
    queryKey: getV1AbuseTicketsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.abuse.tickets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AbuseTickets<
  TData = Extract<Awaited<ReturnType<typeof client.v1.abuse.tickets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.abuse.tickets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.abuse.tickets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AbuseTicketsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.abuse.tickets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AbuseTicketsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AbuseTickets<
  TData = Extract<Awaited<ReturnType<typeof client.v1.abuse.tickets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.abuse.tickets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.abuse.tickets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AbuseTicketsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.abuse.tickets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AbuseTicketsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AbuseTicketsMutationKey() {
  return ['v1', '/v1/abuse/tickets', 'POST'] as const
}

export function getPostV1AbuseTicketsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.abuse.tickets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.abuse.tickets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.abuse.tickets.post>[0]
      options?: Parameters<typeof client.v1.abuse.tickets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AbuseTicketsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.abuse.tickets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AbuseTickets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.abuse.tickets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.abuse.tickets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.abuse.tickets.post>[0]
          options?: Parameters<typeof client.v1.abuse.tickets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AbuseTicketsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AbuseTicketsTicketIdQueryKey(
  params: Parameters<typeof client.v1.abuse.tickets>[0],
) {
  return ['v1', '/v1/abuse/tickets/{ticketId}', params] as const
}

export function getV1AbuseTicketsTicketIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.abuse.tickets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.abuse.tickets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.abuse.tickets>[0],
  options?: Parameters<ReturnType<typeof client.v1.abuse.tickets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.abuse.tickets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AbuseTicketsTicketIdQueryKey>
  >({
    queryKey: getV1AbuseTicketsTicketIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.abuse
        .tickets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AbuseTicketsTicketId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.abuse.tickets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.abuse.tickets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.abuse.tickets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.abuse.tickets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AbuseTicketsTicketIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.abuse.tickets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AbuseTicketsTicketIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AbuseTicketsTicketId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.abuse.tickets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.abuse.tickets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.abuse.tickets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.abuse.tickets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AbuseTicketsTicketIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.abuse.tickets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AbuseTicketsTicketIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
