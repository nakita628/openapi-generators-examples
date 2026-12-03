import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getDeleteV1AftermarketListingsMutationKey() {
  return ['v1', '/v1/aftermarket/listings', 'DELETE'] as const
}

export function getDeleteV1AftermarketListingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.aftermarket.listings.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.aftermarket.listings.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.aftermarket.listings.delete>[0]
      options: Parameters<typeof client.v1.aftermarket.listings.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AftermarketListingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.aftermarket.listings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1AftermarketListings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.aftermarket.listings.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.aftermarket.listings.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.aftermarket.listings.delete>[0]
            options: Parameters<typeof client.v1.aftermarket.listings.delete>[1]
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
    const mutationDefaults = getDeleteV1AftermarketListingsMutationOptions<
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

export function getPostV1AftermarketListingsExpiryMutationKey() {
  return ['v1', '/v1/aftermarket/listings/expiry', 'POST'] as const
}

export function getPostV1AftermarketListingsExpiryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.aftermarket.listings.expiry.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.aftermarket.listings.expiry.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.aftermarket.listings.expiry.post>[0]
      options?: Parameters<typeof client.v1.aftermarket.listings.expiry.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AftermarketListingsExpiryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.aftermarket.listings.expiry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1AftermarketListingsExpiry<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.aftermarket.listings.expiry.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.aftermarket.listings.expiry.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.aftermarket.listings.expiry.post>[0]
            options?: Parameters<typeof client.v1.aftermarket.listings.expiry.post>[1]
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
    const mutationDefaults = getPostV1AftermarketListingsExpiryMutationOptions<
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
