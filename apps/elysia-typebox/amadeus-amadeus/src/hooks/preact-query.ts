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

export function getShoppingKey() {
  return ['shopping'] as const
}

export function getShoppingFlightOffersQueryKey(
  options: Parameters<(typeof client.shopping)['flight-offers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shopping', '/shopping/flight-offers', keyArgs] as const
}

export function getShoppingFlightOffersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.shopping)['flight-offers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.shopping)['flight-offers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.shopping)['flight-offers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.shopping)['flight-offers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShoppingFlightOffersQueryKey>
  >({
    queryKey: getShoppingFlightOffersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shopping['flight-offers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShoppingFlightOffers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.shopping)['flight-offers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.shopping)['flight-offers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.shopping)['flight-offers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShoppingFlightOffersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.shopping)['flight-offers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getShoppingFlightOffersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShoppingFlightOffers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.shopping)['flight-offers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.shopping)['flight-offers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.shopping)['flight-offers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShoppingFlightOffersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.shopping)['flight-offers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getShoppingFlightOffersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostShoppingFlightOffersMutationKey() {
  return ['shopping', '/shopping/flight-offers', 'POST'] as const
}

export function getPostShoppingFlightOffersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.shopping)['flight-offers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.shopping)['flight-offers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.shopping)['flight-offers']['post']>[0]
      options: Parameters<(typeof client.shopping)['flight-offers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShoppingFlightOffersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shopping['flight-offers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShoppingFlightOffers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.shopping)['flight-offers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.shopping)['flight-offers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.shopping)['flight-offers']['post']>[0]
          options: Parameters<(typeof client.shopping)['flight-offers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShoppingFlightOffersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
