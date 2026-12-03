import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getNumberKey() {
  return ['number'] as const
}

export function getAccountNumbersQueryKey(
  options?: Parameters<typeof client.account.numbers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/numbers', keyArgs] as const
}

export function getAccountNumbersQueryOptions(
  options?: Parameters<typeof client.account.numbers.get>[0],
) {
  return {
    queryKey: getAccountNumbersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.numbers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.account.numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.numbers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.account.numbers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.account.numbers.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountNumbersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountNumbersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.numbers.get({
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

export function getPostNumberBuyMutationKey() {
  return ['number', '/number/buy', 'POST'] as const
}

export function getPostNumberBuyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.number.buy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.number.buy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.number.buy.post>[0]
      options?: Parameters<typeof client.number.buy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNumberBuyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.number.buy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNumberBuy<
  TError = Exclude<Awaited<ReturnType<typeof client.number.buy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.number.buy.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.number.buy.post>[0]
            options?: Parameters<typeof client.number.buy.post>[1]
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
  const mutationDefaults = getPostNumberBuyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostNumberCancelMutationKey() {
  return ['number', '/number/cancel', 'POST'] as const
}

export function getPostNumberCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.number.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.number.cancel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.number.cancel.post>[0]
      options?: Parameters<typeof client.number.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNumberCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.number.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNumberCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.number.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.number.cancel.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.number.cancel.post>[0]
            options?: Parameters<typeof client.number.cancel.post>[1]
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
  const mutationDefaults = getPostNumberCancelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNumberSearchQueryKey(options: Parameters<typeof client.number.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['number', '/number/search', keyArgs] as const
}

export function getNumberSearchQueryOptions(
  options: Parameters<typeof client.number.search.get>[0],
) {
  return {
    queryKey: getNumberSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.number.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNumberSearch<
  TData = Extract<Awaited<ReturnType<typeof client.number.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.number.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.number.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.number.search.get>>, { error: null }>['data'],
          ReturnType<typeof getNumberSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.number.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumberSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.number.search.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostNumberUpdateMutationKey() {
  return ['number', '/number/update', 'POST'] as const
}

export function getPostNumberUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.number.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.number.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.number.update.post>[0]
      options?: Parameters<typeof client.number.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNumberUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.number.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNumberUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.number.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.number.update.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.number.update.post>[0]
            options?: Parameters<typeof client.number.update.post>[1]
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
  const mutationDefaults = getPostNumberUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
