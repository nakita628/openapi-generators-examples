import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createShoppingFlightOffers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.shopping)['flight-offers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.shopping)['flight-offers']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.shopping)['flight-offers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShoppingFlightOffersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.shopping)['flight-offers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getShoppingFlightOffersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostShoppingFlightOffers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.shopping)['flight-offers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostShoppingFlightOffersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
