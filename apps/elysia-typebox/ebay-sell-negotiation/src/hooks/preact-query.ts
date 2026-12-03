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

export function getFindEligibleItemsKey() {
  return ['find_eligible_items'] as const
}

export function getSendOfferToInterestedBuyersKey() {
  return ['send_offer_to_interested_buyers'] as const
}

export function getFindEligibleItemsQueryKey(
  options: Parameters<typeof client.find_eligible_items.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['find_eligible_items', '/find_eligible_items', keyArgs] as const
}

export function getFindEligibleItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.find_eligible_items.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.find_eligible_items.get>>['error'], null>,
>(options: Parameters<typeof client.find_eligible_items.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.find_eligible_items.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFindEligibleItemsQueryKey>
  >({
    queryKey: getFindEligibleItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.find_eligible_items.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFindEligibleItems<
  TData = Extract<
    Awaited<ReturnType<typeof client.find_eligible_items.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.find_eligible_items.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.find_eligible_items.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFindEligibleItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.find_eligible_items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFindEligibleItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFindEligibleItems<
  TData = Extract<
    Awaited<ReturnType<typeof client.find_eligible_items.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.find_eligible_items.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.find_eligible_items.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFindEligibleItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.find_eligible_items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFindEligibleItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSendOfferToInterestedBuyersMutationKey() {
  return ['send_offer_to_interested_buyers', '/send_offer_to_interested_buyers', 'POST'] as const
}

export function getPostSendOfferToInterestedBuyersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.send_offer_to_interested_buyers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.send_offer_to_interested_buyers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.send_offer_to_interested_buyers.post>[0]
      options: Parameters<typeof client.send_offer_to_interested_buyers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendOfferToInterestedBuyersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.send_offer_to_interested_buyers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSendOfferToInterestedBuyers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.send_offer_to_interested_buyers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.send_offer_to_interested_buyers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.send_offer_to_interested_buyers.post>[0]
          options: Parameters<typeof client.send_offer_to_interested_buyers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSendOfferToInterestedBuyersMutationOptions<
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
