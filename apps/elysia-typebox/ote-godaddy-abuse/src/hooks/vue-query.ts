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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1AbuseTicketsQueryKey(
  options?: Parameters<typeof client.v1.abuse.tickets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/abuse/tickets', keyArgs] as const
}

export function getV1AbuseTicketsQueryOptions(
  options?: Parameters<typeof client.v1.abuse.tickets.get>[0],
) {
  return {
    queryKey: getV1AbuseTicketsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.abuse.tickets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AbuseTickets<
  TData = Extract<Awaited<ReturnType<typeof client.v1.abuse.tickets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.abuse.tickets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.abuse.tickets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.abuse.tickets.get>>, { error: null }>['data'],
          ReturnType<typeof getV1AbuseTicketsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.abuse.tickets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AbuseTicketsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.abuse.tickets.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.abuse.tickets.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.abuse.tickets.post>[0]
            options?: Parameters<typeof client.v1.abuse.tickets.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.abuse.tickets>[0]>,
) {
  return ['v1', '/v1/abuse/tickets/{ticketId}', toValue(params)] as const
}

export function getV1AbuseTicketsTicketIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.abuse.tickets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.abuse.tickets>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AbuseTicketsTicketIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.abuse
        .tickets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.abuse.tickets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.abuse.tickets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.abuse.tickets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AbuseTicketsTicketIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1AbuseTicketsTicketIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.abuse
          .tickets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
