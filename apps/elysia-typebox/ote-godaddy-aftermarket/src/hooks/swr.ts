import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getDeleteV1AftermarketListingsKey() {
  return ['v1', '/v1/aftermarket/listings', 'DELETE'] as const
}

export function useDeleteV1AftermarketListings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.aftermarket.listings.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.aftermarket.listings.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.aftermarket.listings.delete>[0]
      options: Parameters<typeof client.v1.aftermarket.listings.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AftermarketListingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.aftermarket.listings.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.aftermarket.listings.delete>[0]
        options: Parameters<typeof client.v1.aftermarket.listings.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.aftermarket.listings.delete>[0]
            options: Parameters<typeof client.v1.aftermarket.listings.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.aftermarket.listings.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AftermarketListingsExpiryKey() {
  return ['v1', '/v1/aftermarket/listings/expiry', 'POST'] as const
}

export function usePostV1AftermarketListingsExpiry<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.aftermarket.listings.expiry.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.aftermarket.listings.expiry.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.aftermarket.listings.expiry.post>[0]
      options?: Parameters<typeof client.v1.aftermarket.listings.expiry.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AftermarketListingsExpiryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.aftermarket.listings.expiry.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.aftermarket.listings.expiry.post>[0]
        options?: Parameters<typeof client.v1.aftermarket.listings.expiry.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.aftermarket.listings.expiry.post>[0]
            options?: Parameters<typeof client.v1.aftermarket.listings.expiry.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.aftermarket.listings.expiry.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
