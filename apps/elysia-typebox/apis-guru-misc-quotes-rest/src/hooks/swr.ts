import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getQodKey() {
  return ['qod'] as const
}

export function getQshowKey() {
  return ['qshow'] as const
}

export function getQuoteKey() {
  return ['quote'] as const
}

export function getGetQodKey(options?: Parameters<typeof client.qod.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['qod', '/qod', keyArgs] as const
}

export function useGetQod<
  TError = Exclude<Awaited<ReturnType<typeof client.qod.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.qod.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.qod.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetQodKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.qod.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.qod.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQod<
  TError = Exclude<Awaited<ReturnType<typeof client.qod.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.qod.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.qod.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetQodKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.qod.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.qod.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQodCategoriesKey(options?: Parameters<typeof client.qod.categories.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['qod', '/qod/categories', keyArgs] as const
}

export function useGetQodCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.qod.categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.qod.categories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.qod.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQodCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.qod.categories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.qod.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQodCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.qod.categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.qod.categories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.qod.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQodCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.qod.categories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.qod.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQodLanguagesKey() {
  return ['qod', '/qod/languages'] as const
}

export function useGetQodLanguages<
  TError = Exclude<Awaited<ReturnType<typeof client.qod.languages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.qod.languages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.qod.languages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetQodLanguagesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.qod.languages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.qod.languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQodLanguages<
  TError = Exclude<Awaited<ReturnType<typeof client.qod.languages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.qod.languages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.qod.languages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetQodLanguagesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.qod.languages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.qod.languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQshowKey(options: Parameters<typeof client.qshow.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['qshow', '/qshow', keyArgs] as const
}

export function useGetQshow<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.qshow.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.qshow.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetQshowKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.qshow.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.qshow.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQshow<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.qshow.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.qshow.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetQshowKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.qshow.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.qshow.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutQshowKey() {
  return ['qshow', '/qshow', 'PUT'] as const
}

export function usePutQshow<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.qshow.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.qshow.put>[0]
      options: Parameters<typeof client.qshow.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutQshowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.qshow.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.qshow.put>[0]
        options: Parameters<typeof client.qshow.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.qshow.put>[0]
            options: Parameters<typeof client.qshow.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.qshow.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteQshowKey() {
  return ['qshow', '/qshow', 'DELETE'] as const
}

export function useDeleteQshow<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.qshow.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.qshow.delete>[0]
      options: Parameters<typeof client.qshow.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteQshowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.qshow.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.qshow.delete>[0]
        options: Parameters<typeof client.qshow.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.qshow.delete>[0]
            options: Parameters<typeof client.qshow.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.qshow.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchQshowKey() {
  return ['qshow', '/qshow', 'PATCH'] as const
}

export function usePatchQshow<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.qshow.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.qshow.patch>[0]
      options: Parameters<typeof client.qshow.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchQshowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.qshow.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.qshow.patch>[0]
        options: Parameters<typeof client.qshow.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.qshow.patch>[0]
            options: Parameters<typeof client.qshow.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.qshow.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQshowListKey(options?: Parameters<typeof client.qshow.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['qshow', '/qshow/list', keyArgs] as const
}

export function useGetQshowList<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.qshow.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.qshow.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQshowListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.qshow.list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.qshow.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQshowList<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.qshow.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.qshow.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQshowListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.qshow.list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.qshow.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQshowQuotesKey(options: Parameters<typeof client.qshow.quotes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['qshow', '/qshow/quotes', keyArgs] as const
}

export function useGetQshowQuotes<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.quotes.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.qshow.quotes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.qshow.quotes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQshowQuotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.qshow.quotes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.qshow.quotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQshowQuotes<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.quotes.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.qshow.quotes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.qshow.quotes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQshowQuotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.qshow.quotes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.qshow.quotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostQshowQuotesAddKey() {
  return ['qshow', '/qshow/quotes/add', 'POST'] as const
}

export function usePostQshowQuotesAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.quotes.add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.qshow.quotes.add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.qshow.quotes.add.post>[0]
      options: Parameters<typeof client.qshow.quotes.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQshowQuotesAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.qshow.quotes.add.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.qshow.quotes.add.post>[0]
        options: Parameters<typeof client.qshow.quotes.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.qshow.quotes.add.post>[0]
            options: Parameters<typeof client.qshow.quotes.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.qshow.quotes.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQshowQuotesRemoveKey() {
  return ['qshow', '/qshow/quotes/remove', 'POST'] as const
}

export function usePostQshowQuotesRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.quotes.remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.qshow.quotes.remove.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.qshow.quotes.remove.post>[0]
      options: Parameters<typeof client.qshow.quotes.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQshowQuotesRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.qshow.quotes.remove.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.qshow.quotes.remove.post>[0]
        options: Parameters<typeof client.qshow.quotes.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.qshow.quotes.remove.post>[0]
            options: Parameters<typeof client.qshow.quotes.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.qshow.quotes.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuoteKey(options?: Parameters<typeof client.quote.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote', keyArgs] as const
}

export function useGetQuote<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetQuoteKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.quote.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuote<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetQuoteKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.quote.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutQuoteKey() {
  return ['quote', '/quote', 'PUT'] as const
}

export function usePutQuote<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.put>[0]
      options: Parameters<typeof client.quote.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutQuoteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.quote.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.put>[0]
        options: Parameters<typeof client.quote.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.put>[0]
            options: Parameters<typeof client.quote.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuoteKey() {
  return ['quote', '/quote', 'POST'] as const
}

export function usePostQuote<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.post>[0]
      options: Parameters<typeof client.quote.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuoteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.quote.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.post>[0]
        options: Parameters<typeof client.quote.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.post>[0]
            options: Parameters<typeof client.quote.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteQuoteKey() {
  return ['quote', '/quote', 'DELETE'] as const
}

export function useDeleteQuote<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.delete>[0]
      options: Parameters<typeof client.quote.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteQuoteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.quote.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.delete>[0]
        options: Parameters<typeof client.quote.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.delete>[0]
            options: Parameters<typeof client.quote.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchQuoteKey() {
  return ['quote', '/quote', 'PATCH'] as const
}

export function usePatchQuote<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.patch>[0]
      options: Parameters<typeof client.quote.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchQuoteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.quote.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.patch>[0]
        options: Parameters<typeof client.quote.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.patch>[0]
            options: Parameters<typeof client.quote.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuoteAuthorsPopularKey(
  options?: Parameters<typeof client.quote.authors.popular.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/authors/popular', keyArgs] as const
}

export function useGetQuoteAuthorsPopular<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.authors.popular.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.authors.popular.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.authors.popular.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteAuthorsPopularKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.quote.authors.popular.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.authors.popular.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuoteAuthorsPopular<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.authors.popular.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.authors.popular.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.authors.popular.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteAuthorsPopularKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.quote.authors.popular.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.authors.popular.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQuoteAuthorsSearchKey(
  options?: Parameters<typeof client.quote.authors.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/authors/search', keyArgs] as const
}

export function useGetQuoteAuthorsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.authors.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.authors.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.authors.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteAuthorsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.quote.authors.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.authors.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuoteAuthorsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.authors.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.authors.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.authors.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteAuthorsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.quote.authors.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.authors.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQuoteCategoriesPopularKey(
  options?: Parameters<typeof client.quote.categories.popular.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/categories/popular', keyArgs] as const
}

export function useGetQuoteCategoriesPopular<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.categories.popular.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.quote.categories.popular.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.categories.popular.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteCategoriesPopularKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.quote.categories.popular.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.categories.popular.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuoteCategoriesPopular<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.categories.popular.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.quote.categories.popular.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.categories.popular.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteCategoriesPopularKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.quote.categories.popular.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.categories.popular.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQuoteCategoriesSearchKey(
  options?: Parameters<typeof client.quote.categories.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/categories/search', keyArgs] as const
}

export function useGetQuoteCategoriesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.categories.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.quote.categories.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.categories.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteCategoriesSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.quote.categories.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.categories.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuoteCategoriesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.categories.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.quote.categories.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.categories.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteCategoriesSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.quote.categories.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.categories.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutQuoteDislikeKey() {
  return ['quote', '/quote/dislike', 'PUT'] as const
}

export function usePutQuoteDislike<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.dislike.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.dislike.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.dislike.put>[0]
      options: Parameters<typeof client.quote.dislike.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutQuoteDislikeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.quote.dislike.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.dislike.put>[0]
        options: Parameters<typeof client.quote.dislike.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.dislike.put>[0]
            options: Parameters<typeof client.quote.dislike.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.dislike.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuoteDislikeKey() {
  return ['quote', '/quote/dislike', 'POST'] as const
}

export function usePostQuoteDislike<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.dislike.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.dislike.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.dislike.post>[0]
      options: Parameters<typeof client.quote.dislike.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuoteDislikeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.quote.dislike.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.dislike.post>[0]
        options: Parameters<typeof client.quote.dislike.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.dislike.post>[0]
            options: Parameters<typeof client.quote.dislike.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.dislike.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteQuoteDislikeKey() {
  return ['quote', '/quote/dislike', 'DELETE'] as const
}

export function useDeleteQuoteDislike<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.dislike.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.dislike.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.dislike.delete>[0]
      options: Parameters<typeof client.quote.dislike.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteQuoteDislikeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.quote.dislike.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.dislike.delete>[0]
        options: Parameters<typeof client.quote.dislike.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.dislike.delete>[0]
            options: Parameters<typeof client.quote.dislike.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.dislike.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuoteImageKey(options: Parameters<typeof client.quote.image.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/image', keyArgs] as const
}

export function useGetQuoteImage<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.image.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.quote.image.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteImageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.quote.image.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.image.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuoteImage<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.image.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.quote.image.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteImageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.quote.image.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.image.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutQuoteImageKey() {
  return ['quote', '/quote/image', 'PUT'] as const
}

export function usePutQuoteImage<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.image.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.image.put>[0]
      options: Parameters<typeof client.quote.image.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutQuoteImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.quote.image.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.image.put>[0]
        options: Parameters<typeof client.quote.image.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.image.put>[0]
            options: Parameters<typeof client.quote.image.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.image.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteQuoteImageKey() {
  return ['quote', '/quote/image', 'DELETE'] as const
}

export function useDeleteQuoteImage<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.image.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.image.delete>[0]
      options: Parameters<typeof client.quote.image.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteQuoteImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.quote.image.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.image.delete>[0]
        options: Parameters<typeof client.quote.image.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.image.delete>[0]
            options: Parameters<typeof client.quote.image.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.image.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuoteImageBackgroundKey() {
  return ['quote', '/quote/image/background', 'POST'] as const
}

export function usePostQuoteImageBackground<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.background.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.quote.image.background.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.quote.image.background.post>[0]
      options?: Parameters<typeof client.quote.image.background.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuoteImageBackgroundKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.quote.image.background.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.quote.image.background.post>[0]
        options?: Parameters<typeof client.quote.image.background.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.quote.image.background.post>[0]
            options?: Parameters<typeof client.quote.image.background.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.image.background.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteQuoteImageBackgroundKey() {
  return ['quote', '/quote/image/background', 'DELETE'] as const
}

export function useDeleteQuoteImageBackground<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.background.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.quote.image.background.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.image.background.delete>[0]
      options: Parameters<typeof client.quote.image.background.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteQuoteImageBackgroundKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.quote.image.background.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.image.background.delete>[0]
        options: Parameters<typeof client.quote.image.background.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.image.background.delete>[0]
            options: Parameters<typeof client.quote.image.background.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.image.background.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuoteImageBackgroundListKey(
  options?: Parameters<typeof client.quote.image.background.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/image/background/list', keyArgs] as const
}

export function useGetQuoteImageBackgroundList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.quote.image.background.list.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.quote.image.background.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.image.background.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteImageBackgroundListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.quote.image.background.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.image.background.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuoteImageBackgroundList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.quote.image.background.list.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.quote.image.background.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.image.background.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteImageBackgroundListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.quote.image.background.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.image.background.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQuoteImageBackgroundSearchKey(
  options?: Parameters<typeof client.quote.image.background.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/image/background/search', keyArgs] as const
}

export function useGetQuoteImageBackgroundSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.quote.image.background.search.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.quote.image.background.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.image.background.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteImageBackgroundSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.quote.image.background.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.image.background.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuoteImageBackgroundSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.quote.image.background.search.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.quote.image.background.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.image.background.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteImageBackgroundSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.quote.image.background.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.image.background.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostQuoteImageBackgroundTagsAddKey() {
  return ['quote', '/quote/image/background/tags/add', 'POST'] as const
}

export function usePostQuoteImageBackgroundTagsAdd<
  TError = Exclude<
    Awaited<ReturnType<typeof client.quote.image.background.tags.add.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.quote.image.background.tags.add.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.image.background.tags.add.post>[0]
      options: Parameters<typeof client.quote.image.background.tags.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuoteImageBackgroundTagsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.quote.image.background.tags.add.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.image.background.tags.add.post>[0]
        options: Parameters<typeof client.quote.image.background.tags.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.image.background.tags.add.post>[0]
            options: Parameters<typeof client.quote.image.background.tags.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.image.background.tags.add.post(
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

export function getPostQuoteImageBackgroundTagsRemoveKey() {
  return ['quote', '/quote/image/background/tags/remove', 'POST'] as const
}

export function usePostQuoteImageBackgroundTagsRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.quote.image.background.tags.remove.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.quote.image.background.tags.remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.image.background.tags.remove.post>[0]
      options: Parameters<typeof client.quote.image.background.tags.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuoteImageBackgroundTagsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.quote.image.background.tags.remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.image.background.tags.remove.post>[0]
        options: Parameters<typeof client.quote.image.background.tags.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.image.background.tags.remove.post>[0]
            options: Parameters<typeof client.quote.image.background.tags.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.image.background.tags.remove.post(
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

export function getPostQuoteImageFontKey() {
  return ['quote', '/quote/image/font', 'POST'] as const
}

export function usePostQuoteImageFont<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.font.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.image.font.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.quote.image.font.post>[0]
      options?: Parameters<typeof client.quote.image.font.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuoteImageFontKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.quote.image.font.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.quote.image.font.post>[0]
        options?: Parameters<typeof client.quote.image.font.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.quote.image.font.post>[0]
            options?: Parameters<typeof client.quote.image.font.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.image.font.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteQuoteImageFontKey() {
  return ['quote', '/quote/image/font', 'DELETE'] as const
}

export function useDeleteQuoteImageFont<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.font.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.image.font.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.image.font.delete>[0]
      options: Parameters<typeof client.quote.image.font.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteQuoteImageFontKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.quote.image.font.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.image.font.delete>[0]
        options: Parameters<typeof client.quote.image.font.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.image.font.delete>[0]
            options: Parameters<typeof client.quote.image.font.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.image.font.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuoteImageFontListKey(
  options?: Parameters<typeof client.quote.image.font.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/image/font/list', keyArgs] as const
}

export function useGetQuoteImageFontList<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.font.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.image.font.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.image.font.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteImageFontListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.quote.image.font.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.image.font.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuoteImageFontList<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.font.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.image.font.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.image.font.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteImageFontListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.quote.image.font.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.image.font.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQuoteImageFontSearchKey(
  options?: Parameters<typeof client.quote.image.font.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/image/font/search', keyArgs] as const
}

export function useGetQuoteImageFontSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.font.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.quote.image.font.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.image.font.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteImageFontSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.quote.image.font.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.image.font.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuoteImageFontSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.font.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.quote.image.font.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.image.font.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteImageFontSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.quote.image.font.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.image.font.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostQuoteImageFontTagsAddKey() {
  return ['quote', '/quote/image/font/tags/add', 'POST'] as const
}

export function usePostQuoteImageFontTagsAdd<
  TError = Exclude<
    Awaited<ReturnType<typeof client.quote.image.font.tags.add.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.quote.image.font.tags.add.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.image.font.tags.add.post>[0]
      options: Parameters<typeof client.quote.image.font.tags.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuoteImageFontTagsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.quote.image.font.tags.add.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.image.font.tags.add.post>[0]
        options: Parameters<typeof client.quote.image.font.tags.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.image.font.tags.add.post>[0]
            options: Parameters<typeof client.quote.image.font.tags.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.image.font.tags.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuoteImageFontTagsRemoveKey() {
  return ['quote', '/quote/image/font/tags/remove', 'POST'] as const
}

export function usePostQuoteImageFontTagsRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.quote.image.font.tags.remove.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.quote.image.font.tags.remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.image.font.tags.remove.post>[0]
      options: Parameters<typeof client.quote.image.font.tags.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuoteImageFontTagsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.quote.image.font.tags.remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.image.font.tags.remove.post>[0]
        options: Parameters<typeof client.quote.image.font.tags.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.image.font.tags.remove.post>[0]
            options: Parameters<typeof client.quote.image.font.tags.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.image.font.tags.remove.post(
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

export function getGetQuoteImageSearchKey(
  options?: Parameters<typeof client.quote.image.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/image/search', keyArgs] as const
}

export function useGetQuoteImageSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.image.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.image.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteImageSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.quote.image.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.image.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuoteImageSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.image.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.image.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteImageSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.quote.image.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.image.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutQuoteLikeKey() {
  return ['quote', '/quote/like', 'PUT'] as const
}

export function usePutQuoteLike<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.like.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.like.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.like.put>[0]
      options: Parameters<typeof client.quote.like.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutQuoteLikeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.quote.like.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.like.put>[0]
        options: Parameters<typeof client.quote.like.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.like.put>[0]
            options: Parameters<typeof client.quote.like.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.like.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuoteLikeKey() {
  return ['quote', '/quote/like', 'POST'] as const
}

export function usePostQuoteLike<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.like.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.like.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.like.post>[0]
      options: Parameters<typeof client.quote.like.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuoteLikeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.quote.like.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.like.post>[0]
        options: Parameters<typeof client.quote.like.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.like.post>[0]
            options: Parameters<typeof client.quote.like.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.like.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteQuoteLikeKey() {
  return ['quote', '/quote/like', 'DELETE'] as const
}

export function useDeleteQuoteLike<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.like.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.like.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.like.delete>[0]
      options: Parameters<typeof client.quote.like.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteQuoteLikeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.quote.like.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.like.delete>[0]
        options: Parameters<typeof client.quote.like.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.like.delete>[0]
            options: Parameters<typeof client.quote.like.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.like.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuoteListKey(options?: Parameters<typeof client.quote.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/list', keyArgs] as const
}

export function useGetQuoteList<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.quote.list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuoteList<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.list.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.quote.list.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQuoteRandomKey(options?: Parameters<typeof client.quote.random.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/random', keyArgs] as const
}

export function useGetQuoteRandom<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.random.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.random.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.random.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteRandomKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.quote.random.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.random.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuoteRandom<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.random.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.random.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.random.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteRandomKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.quote.random.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.random.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQuoteSearchKey(options?: Parameters<typeof client.quote.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/search', keyArgs] as const
}

export function useGetQuoteSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.quote.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuoteSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quote.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.quote.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostQuoteTagsAddKey() {
  return ['quote', '/quote/tags/add', 'POST'] as const
}

export function usePostQuoteTagsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.tags.add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.tags.add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.tags.add.post>[0]
      options: Parameters<typeof client.quote.tags.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuoteTagsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.quote.tags.add.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.tags.add.post>[0]
        options: Parameters<typeof client.quote.tags.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.tags.add.post>[0]
            options: Parameters<typeof client.quote.tags.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.tags.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuoteTagsRemoveKey() {
  return ['quote', '/quote/tags/remove', 'POST'] as const
}

export function usePostQuoteTagsRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.tags.remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.quote.tags.remove.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.quote.tags.remove.post>[0]
      options: Parameters<typeof client.quote.tags.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuoteTagsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.quote.tags.remove.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.quote.tags.remove.post>[0]
        options: Parameters<typeof client.quote.tags.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.quote.tags.remove.post>[0]
            options: Parameters<typeof client.quote.tags.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote.tags.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
