import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createFindEligibleItems<
  TData = Extract<
    Awaited<ReturnType<typeof client.find_eligible_items.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.find_eligible_items.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.find_eligible_items.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFindEligibleItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.find_eligible_items.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFindEligibleItemsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSendOfferToInterestedBuyers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.send_offer_to_interested_buyers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendOfferToInterestedBuyersMutationOptions<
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
