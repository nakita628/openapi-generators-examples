import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getNumbersKey() {
  return ['numbers'] as const
}

export function getNumbersBaseQueryKey(options: Parameters<typeof client.numbers.base.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/base', keyArgs] as const
}

export function getNumbersBaseQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.base.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.base.get>>['error'], null>,
>(options: Parameters<typeof client.numbers.base.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.numbers.base.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersBaseQueryKey>
  >({
    queryKey: getNumbersBaseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.base.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersBase<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.base.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.base.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.base.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersBaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.base.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNumbersBaseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersBase<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.base.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.base.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.base.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersBaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.base.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNumbersBaseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersBaseBinaryQueryKey(
  options: Parameters<typeof client.numbers.base.binary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/base/binary', keyArgs] as const
}

export function getNumbersBaseBinaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.base.binary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.base.binary.get>>['error'], null>,
>(options: Parameters<typeof client.numbers.base.binary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.numbers.base.binary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersBaseBinaryQueryKey>
  >({
    queryKey: getNumbersBaseBinaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.base.binary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersBaseBinary<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.base.binary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.base.binary.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.numbers.base.binary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersBaseBinaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.base.binary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNumbersBaseBinaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersBaseBinary<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.base.binary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.base.binary.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.numbers.base.binary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersBaseBinaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.base.binary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNumbersBaseBinaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersBaseHexQueryKey(
  options: Parameters<typeof client.numbers.base.hex.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/base/hex', keyArgs] as const
}

export function getNumbersBaseHexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.base.hex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.base.hex.get>>['error'], null>,
>(options: Parameters<typeof client.numbers.base.hex.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.numbers.base.hex.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersBaseHexQueryKey>
  >({
    queryKey: getNumbersBaseHexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.base.hex.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersBaseHex<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.base.hex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.base.hex.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.base.hex.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersBaseHexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.base.hex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNumbersBaseHexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersBaseHex<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.base.hex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.base.hex.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.base.hex.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersBaseHexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.base.hex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNumbersBaseHexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersBaseOctalQueryKey(
  options: Parameters<typeof client.numbers.base.octal.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/base/octal', keyArgs] as const
}

export function getNumbersBaseOctalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.base.octal.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.base.octal.get>>['error'], null>,
>(options: Parameters<typeof client.numbers.base.octal.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.numbers.base.octal.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersBaseOctalQueryKey>
  >({
    queryKey: getNumbersBaseOctalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.base.octal.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersBaseOctal<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.base.octal.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.base.octal.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.base.octal.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersBaseOctalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.base.octal.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNumbersBaseOctalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersBaseOctal<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.base.octal.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.base.octal.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.base.octal.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersBaseOctalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.base.octal.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNumbersBaseOctalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersCardinalQueryKey(
  options?: Parameters<typeof client.numbers.cardinal.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/cardinal', keyArgs] as const
}

export function getNumbersCardinalQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.cardinal.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.cardinal.get>>['error'], null>,
>(options?: Parameters<typeof client.numbers.cardinal.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.numbers.cardinal.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersCardinalQueryKey>
  >({
    queryKey: getNumbersCardinalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.cardinal.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersCardinal<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.cardinal.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.cardinal.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.cardinal.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersCardinalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.cardinal.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersCardinalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersCardinal<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.cardinal.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.cardinal.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.cardinal.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersCardinalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.cardinal.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersCardinalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersCurrencyQueryKey(
  options?: Parameters<typeof client.numbers.currency.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/currency', keyArgs] as const
}

export function getNumbersCurrencyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.currency.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.currency.get>>['error'], null>,
>(options?: Parameters<typeof client.numbers.currency.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.numbers.currency.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersCurrencyQueryKey>
  >({
    queryKey: getNumbersCurrencyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.currency.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersCurrency<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.currency.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.currency.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.currency.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersCurrencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.currency.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersCurrencyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersCurrency<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.currency.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.currency.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.currency.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersCurrencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.currency.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersCurrencyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersFactQueryKey(options: Parameters<typeof client.numbers.fact.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/fact', keyArgs] as const
}

export function getNumbersFactQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.fact.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.fact.get>>['error'], null>,
>(options: Parameters<typeof client.numbers.fact.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.numbers.fact.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersFactQueryKey>
  >({
    queryKey: getNumbersFactQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.fact.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersFact<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.fact.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.fact.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.fact.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersFactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.fact.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNumbersFactQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersFact<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.fact.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.fact.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.fact.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersFactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.fact.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNumbersFactQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersIsCubeQueryKey(
  options?: Parameters<(typeof client.numbers)['is-cube']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/is-cube', keyArgs] as const
}

export function getNumbersIsCubeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers)['is-cube']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.numbers)['is-cube']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.numbers)['is-cube']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.numbers)['is-cube']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersIsCubeQueryKey>
  >({
    queryKey: getNumbersIsCubeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers['is-cube'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersIsCube<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers)['is-cube']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.numbers)['is-cube']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers)['is-cube']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersIsCubeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers)['is-cube']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersIsCubeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersIsCube<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers)['is-cube']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.numbers)['is-cube']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers)['is-cube']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersIsCubeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers)['is-cube']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersIsCubeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersIsPalindromeQueryKey(
  options?: Parameters<(typeof client.numbers)['is-palindrome']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/is-palindrome', keyArgs] as const
}

export function getNumbersIsPalindromeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers)['is-palindrome']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers)['is-palindrome']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.numbers)['is-palindrome']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.numbers)['is-palindrome']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersIsPalindromeQueryKey>
  >({
    queryKey: getNumbersIsPalindromeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers['is-palindrome'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersIsPalindrome<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers)['is-palindrome']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers)['is-palindrome']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers)['is-palindrome']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersIsPalindromeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers)['is-palindrome']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersIsPalindromeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersIsPalindrome<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers)['is-palindrome']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers)['is-palindrome']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers)['is-palindrome']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersIsPalindromeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers)['is-palindrome']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersIsPalindromeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersIsSquareQueryKey(
  options?: Parameters<(typeof client.numbers)['is-square']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/is-square', keyArgs] as const
}

export function getNumbersIsSquareQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers)['is-square']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.numbers)['is-square']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.numbers)['is-square']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.numbers)['is-square']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersIsSquareQueryKey>
  >({
    queryKey: getNumbersIsSquareQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers['is-square'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersIsSquare<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers)['is-square']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.numbers)['is-square']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers)['is-square']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersIsSquareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers)['is-square']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersIsSquareQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersIsSquare<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers)['is-square']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.numbers)['is-square']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers)['is-square']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersIsSquareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers)['is-square']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersIsSquareQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersIsTriangleQueryKey(
  options?: Parameters<(typeof client.numbers)['is-triangle']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/is-triangle', keyArgs] as const
}

export function getNumbersIsTriangleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers)['is-triangle']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers)['is-triangle']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.numbers)['is-triangle']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.numbers)['is-triangle']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersIsTriangleQueryKey>
  >({
    queryKey: getNumbersIsTriangleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers['is-triangle'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersIsTriangle<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers)['is-triangle']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers)['is-triangle']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers)['is-triangle']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersIsTriangleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers)['is-triangle']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersIsTriangleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersIsTriangle<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers)['is-triangle']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers)['is-triangle']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers)['is-triangle']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersIsTriangleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers)['is-triangle']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersIsTriangleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersNodQueryKey() {
  return ['numbers', '/numbers/nod'] as const
}

export function getNumbersNodQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.nod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.nod.get>>['error'], null>,
>(options?: Parameters<typeof client.numbers.nod.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.numbers.nod.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersNodQueryKey>
  >({
    queryKey: getNumbersNodQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.nod.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersNod<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.nod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.nod.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.nod.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersNodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.nod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersNodQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersNod<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.nod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.nod.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.nod.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersNodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.nod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersNodQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersNumeralChineseQueryKey(
  options?: Parameters<typeof client.numbers.numeral.chinese.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/numeral/chinese', keyArgs] as const
}

export function getNumbersNumeralChineseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.numeral.chinese.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.numeral.chinese.get>>['error'], null>,
>(options?: Parameters<typeof client.numbers.numeral.chinese.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.numbers.numeral.chinese.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersNumeralChineseQueryKey>
  >({
    queryKey: getNumbersNumeralChineseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.numeral.chinese.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersNumeralChinese<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.numeral.chinese.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.numeral.chinese.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.numbers.numeral.chinese.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersNumeralChineseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.numeral.chinese.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersNumeralChineseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersNumeralChinese<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.numeral.chinese.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.numeral.chinese.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.numbers.numeral.chinese.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersNumeralChineseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.numeral.chinese.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersNumeralChineseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersNumeralEgyptianQueryKey(
  options?: Parameters<typeof client.numbers.numeral.egyptian.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/numeral/egyptian', keyArgs] as const
}

export function getNumbersNumeralEgyptianQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.numeral.egyptian.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.numeral.egyptian.get>>['error'], null>,
>(options?: Parameters<typeof client.numbers.numeral.egyptian.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.numbers.numeral.egyptian.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersNumeralEgyptianQueryKey>
  >({
    queryKey: getNumbersNumeralEgyptianQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.numeral.egyptian.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersNumeralEgyptian<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.numeral.egyptian.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.numeral.egyptian.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.numbers.numeral.egyptian.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersNumeralEgyptianQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.numeral.egyptian.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersNumeralEgyptianQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersNumeralEgyptian<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.numeral.egyptian.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.numeral.egyptian.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.numbers.numeral.egyptian.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersNumeralEgyptianQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.numeral.egyptian.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersNumeralEgyptianQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersNumeralRomanQueryKey(
  options?: Parameters<typeof client.numbers.numeral.roman.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/numeral/roman', keyArgs] as const
}

export function getNumbersNumeralRomanQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.numeral.roman.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.numeral.roman.get>>['error'], null>,
>(options?: Parameters<typeof client.numbers.numeral.roman.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.numbers.numeral.roman.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersNumeralRomanQueryKey>
  >({
    queryKey: getNumbersNumeralRomanQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.numeral.roman.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersNumeralRoman<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.numeral.roman.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.numeral.roman.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.numbers.numeral.roman.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersNumeralRomanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.numeral.roman.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersNumeralRomanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersNumeralRoman<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.numeral.roman.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.numeral.roman.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.numbers.numeral.roman.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersNumeralRomanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.numeral.roman.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersNumeralRomanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersOrdinalQueryKey(
  options?: Parameters<typeof client.numbers.ordinal.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/ordinal', keyArgs] as const
}

export function getNumbersOrdinalQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.ordinal.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.ordinal.get>>['error'], null>,
>(options?: Parameters<typeof client.numbers.ordinal.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.numbers.ordinal.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersOrdinalQueryKey>
  >({
    queryKey: getNumbersOrdinalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.ordinal.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersOrdinal<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.ordinal.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.ordinal.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.ordinal.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersOrdinalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.ordinal.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersOrdinalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersOrdinal<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.ordinal.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.ordinal.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.ordinal.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersOrdinalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.ordinal.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersOrdinalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersPiQueryKey(options?: Parameters<typeof client.numbers.pi.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/pi', keyArgs] as const
}

export function getNumbersPiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.pi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.pi.get>>['error'], null>,
>(options?: Parameters<typeof client.numbers.pi.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.numbers.pi.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersPiQueryKey>
  >({
    queryKey: getNumbersPiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.pi.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersPi<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.pi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.pi.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.pi.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersPiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.pi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersPiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersPi<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.pi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.pi.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.pi.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersPiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.pi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersPiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersPrimeFactorsQueryKey(
  options?: Parameters<typeof client.numbers.prime.factors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/prime/factors', keyArgs] as const
}

export function getNumbersPrimeFactorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.prime.factors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.prime.factors.get>>['error'], null>,
>(options?: Parameters<typeof client.numbers.prime.factors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.numbers.prime.factors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersPrimeFactorsQueryKey>
  >({
    queryKey: getNumbersPrimeFactorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.prime.factors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersPrimeFactors<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.prime.factors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.prime.factors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.numbers.prime.factors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersPrimeFactorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.prime.factors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersPrimeFactorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersPrimeFactors<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.prime.factors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.prime.factors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.numbers.prime.factors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersPrimeFactorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.prime.factors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersPrimeFactorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersPrimeIsFermatPrimeQueryKey(
  options?: Parameters<(typeof client.numbers.prime)['is-fermat-prime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/prime/is-fermat-prime', keyArgs] as const
}

export function getNumbersPrimeIsFermatPrimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-fermat-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-fermat-prime']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.numbers.prime)['is-fermat-prime']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.numbers.prime)['is-fermat-prime']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersPrimeIsFermatPrimeQueryKey>
  >({
    queryKey: getNumbersPrimeIsFermatPrimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.prime['is-fermat-prime'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersPrimeIsFermatPrime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-fermat-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-fermat-prime']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers.prime)['is-fermat-prime']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersPrimeIsFermatPrimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-fermat-prime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersPrimeIsFermatPrimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersPrimeIsFermatPrime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-fermat-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-fermat-prime']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers.prime)['is-fermat-prime']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersPrimeIsFermatPrimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-fermat-prime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersPrimeIsFermatPrimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersPrimeIsFibonacciPrimeQueryKey(
  options?: Parameters<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/prime/is-fibonacci-prime', keyArgs] as const
}

export function getNumbersPrimeIsFibonacciPrimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersPrimeIsFibonacciPrimeQueryKey>
  >({
    queryKey: getNumbersPrimeIsFibonacciPrimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.prime['is-fibonacci-prime'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersPrimeIsFibonacciPrime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersPrimeIsFibonacciPrimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNumbersPrimeIsFibonacciPrimeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNumbersPrimeIsFibonacciPrime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersPrimeIsFibonacciPrimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNumbersPrimeIsFibonacciPrimeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNumbersPrimeIsMersennePrimeQueryKey(
  options?: Parameters<(typeof client.numbers.prime)['is-mersenne-prime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/prime/is-mersenne-prime', keyArgs] as const
}

export function getNumbersPrimeIsMersennePrimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-mersenne-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-mersenne-prime']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.numbers.prime)['is-mersenne-prime']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.numbers.prime)['is-mersenne-prime']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersPrimeIsMersennePrimeQueryKey>
  >({
    queryKey: getNumbersPrimeIsMersennePrimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.prime['is-mersenne-prime'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersPrimeIsMersennePrime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-mersenne-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-mersenne-prime']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers.prime)['is-mersenne-prime']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersPrimeIsMersennePrimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-mersenne-prime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNumbersPrimeIsMersennePrimeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNumbersPrimeIsMersennePrime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-mersenne-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-mersenne-prime']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers.prime)['is-mersenne-prime']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersPrimeIsMersennePrimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-mersenne-prime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNumbersPrimeIsMersennePrimeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNumbersPrimeIsPartitionPrimeQueryKey(
  options?: Parameters<(typeof client.numbers.prime)['is-partition-prime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/prime/is-partition-prime', keyArgs] as const
}

export function getNumbersPrimeIsPartitionPrimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-partition-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-partition-prime']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.numbers.prime)['is-partition-prime']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.numbers.prime)['is-partition-prime']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersPrimeIsPartitionPrimeQueryKey>
  >({
    queryKey: getNumbersPrimeIsPartitionPrimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.prime['is-partition-prime'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersPrimeIsPartitionPrime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-partition-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-partition-prime']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers.prime)['is-partition-prime']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersPrimeIsPartitionPrimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-partition-prime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNumbersPrimeIsPartitionPrimeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNumbersPrimeIsPartitionPrime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-partition-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-partition-prime']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers.prime)['is-partition-prime']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersPrimeIsPartitionPrimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-partition-prime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNumbersPrimeIsPartitionPrimeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNumbersPrimeIsPellPrimeQueryKey(
  options?: Parameters<(typeof client.numbers.prime)['is-pell-prime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/prime/is-pell-prime', keyArgs] as const
}

export function getNumbersPrimeIsPellPrimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-pell-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-pell-prime']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.numbers.prime)['is-pell-prime']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.numbers.prime)['is-pell-prime']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersPrimeIsPellPrimeQueryKey>
  >({
    queryKey: getNumbersPrimeIsPellPrimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.prime['is-pell-prime'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersPrimeIsPellPrime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-pell-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-pell-prime']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers.prime)['is-pell-prime']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersPrimeIsPellPrimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-pell-prime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersPrimeIsPellPrimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersPrimeIsPellPrime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-pell-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-pell-prime']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers.prime)['is-pell-prime']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersPrimeIsPellPrimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-pell-prime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersPrimeIsPellPrimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersPrimeIsPerfectQueryKey(
  options?: Parameters<(typeof client.numbers.prime)['is-perfect']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/prime/is-perfect', keyArgs] as const
}

export function getNumbersPrimeIsPerfectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-perfect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-perfect']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.numbers.prime)['is-perfect']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.numbers.prime)['is-perfect']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersPrimeIsPerfectQueryKey>
  >({
    queryKey: getNumbersPrimeIsPerfectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.prime['is-perfect'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersPrimeIsPerfect<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-perfect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-perfect']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers.prime)['is-perfect']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersPrimeIsPerfectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-perfect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersPrimeIsPerfectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersPrimeIsPerfect<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-perfect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-perfect']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers.prime)['is-perfect']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersPrimeIsPerfectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-perfect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersPrimeIsPerfectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersPrimeIsPrimeQueryKey(
  options?: Parameters<(typeof client.numbers.prime)['is-prime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/prime/is-prime', keyArgs] as const
}

export function getNumbersPrimeIsPrimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-prime']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.numbers.prime)['is-prime']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.numbers.prime)['is-prime']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersPrimeIsPrimeQueryKey>
  >({
    queryKey: getNumbersPrimeIsPrimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.prime['is-prime'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersPrimeIsPrime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-prime']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers.prime)['is-prime']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersPrimeIsPrimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-prime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersPrimeIsPrimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersPrimeIsPrime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-prime']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.numbers.prime)['is-prime']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersPrimeIsPrimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-prime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersPrimeIsPrimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersRandomQueryKey(
  options?: Parameters<typeof client.numbers.random.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/random', keyArgs] as const
}

export function getNumbersRandomQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.random.get>>['error'], null>,
>(options?: Parameters<typeof client.numbers.random.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.numbers.random.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersRandomQueryKey>
  >({
    queryKey: getNumbersRandomQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersRandom<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.random.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersRandomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersRandomQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersRandom<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.random.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersRandomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersRandomQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
