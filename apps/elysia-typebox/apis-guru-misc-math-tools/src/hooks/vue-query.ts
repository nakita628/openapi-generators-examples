import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getNumbersKey() {
  return ['numbers'] as const
}

export function getNumbersBaseQueryKey(options: Parameters<typeof client.numbers.base.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/base', keyArgs] as const
}

export function getNumbersBaseQueryOptions(options: Parameters<typeof client.numbers.base.get>[0]) {
  return {
    queryKey: getNumbersBaseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.base.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNumbersBase<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.base.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.base.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.base.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.numbers.base.get>>, { error: null }>['data'],
          ReturnType<typeof getNumbersBaseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.base.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersBaseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.base.get({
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

export function getNumbersBaseBinaryQueryKey(
  options: Parameters<typeof client.numbers.base.binary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/base/binary', keyArgs] as const
}

export function getNumbersBaseBinaryQueryOptions(
  options: Parameters<typeof client.numbers.base.binary.get>[0],
) {
  return {
    queryKey: getNumbersBaseBinaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.base.binary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.numbers.base.binary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.numbers.base.binary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumbersBaseBinaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.base.binary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersBaseBinaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.base.binary.get({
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

export function getNumbersBaseHexQueryKey(
  options: Parameters<typeof client.numbers.base.hex.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/base/hex', keyArgs] as const
}

export function getNumbersBaseHexQueryOptions(
  options: Parameters<typeof client.numbers.base.hex.get>[0],
) {
  return {
    queryKey: getNumbersBaseHexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.base.hex.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNumbersBaseHex<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.base.hex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.base.hex.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.base.hex.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.numbers.base.hex.get>>, { error: null }>['data'],
          ReturnType<typeof getNumbersBaseHexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.base.hex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersBaseHexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.base.hex.get({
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

export function getNumbersBaseOctalQueryKey(
  options: Parameters<typeof client.numbers.base.octal.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/base/octal', keyArgs] as const
}

export function getNumbersBaseOctalQueryOptions(
  options: Parameters<typeof client.numbers.base.octal.get>[0],
) {
  return {
    queryKey: getNumbersBaseOctalQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.base.octal.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.numbers.base.octal.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.numbers.base.octal.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumbersBaseOctalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.base.octal.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersBaseOctalQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.base.octal.get({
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

export function getNumbersCardinalQueryKey(
  options?: Parameters<typeof client.numbers.cardinal.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/cardinal', keyArgs] as const
}

export function getNumbersCardinalQueryOptions(
  options?: Parameters<typeof client.numbers.cardinal.get>[0],
) {
  return {
    queryKey: getNumbersCardinalQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.cardinal.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNumbersCardinal<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.cardinal.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.cardinal.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.cardinal.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.numbers.cardinal.get>>, { error: null }>['data'],
          ReturnType<typeof getNumbersCardinalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.cardinal.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersCardinalQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.cardinal.get({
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

export function getNumbersCurrencyQueryKey(
  options?: Parameters<typeof client.numbers.currency.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/currency', keyArgs] as const
}

export function getNumbersCurrencyQueryOptions(
  options?: Parameters<typeof client.numbers.currency.get>[0],
) {
  return {
    queryKey: getNumbersCurrencyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.currency.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNumbersCurrency<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.currency.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.currency.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.currency.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.numbers.currency.get>>, { error: null }>['data'],
          ReturnType<typeof getNumbersCurrencyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.currency.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersCurrencyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.currency.get({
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

export function getNumbersFactQueryKey(options: Parameters<typeof client.numbers.fact.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/fact', keyArgs] as const
}

export function getNumbersFactQueryOptions(options: Parameters<typeof client.numbers.fact.get>[0]) {
  return {
    queryKey: getNumbersFactQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.fact.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNumbersFact<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.fact.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.fact.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.fact.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.numbers.fact.get>>, { error: null }>['data'],
          ReturnType<typeof getNumbersFactQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.fact.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersFactQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.fact.get({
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

export function getNumbersIsCubeQueryKey(
  options?: Parameters<(typeof client.numbers)['is-cube']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/is-cube', keyArgs] as const
}

export function getNumbersIsCubeQueryOptions(
  options?: Parameters<(typeof client.numbers)['is-cube']['get']>[0],
) {
  return {
    queryKey: getNumbersIsCubeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers['is-cube'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers)['is-cube']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.numbers)['is-cube']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumbersIsCubeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers)['is-cube']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersIsCubeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers['is-cube'].get({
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

export function getNumbersIsPalindromeQueryKey(
  options?: Parameters<(typeof client.numbers)['is-palindrome']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/is-palindrome', keyArgs] as const
}

export function getNumbersIsPalindromeQueryOptions(
  options?: Parameters<(typeof client.numbers)['is-palindrome']['get']>[0],
) {
  return {
    queryKey: getNumbersIsPalindromeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers['is-palindrome'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers)['is-palindrome']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.numbers)['is-palindrome']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumbersIsPalindromeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers)['is-palindrome']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersIsPalindromeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers['is-palindrome'].get({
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

export function getNumbersIsSquareQueryKey(
  options?: Parameters<(typeof client.numbers)['is-square']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/is-square', keyArgs] as const
}

export function getNumbersIsSquareQueryOptions(
  options?: Parameters<(typeof client.numbers)['is-square']['get']>[0],
) {
  return {
    queryKey: getNumbersIsSquareQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers['is-square'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers)['is-square']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.numbers)['is-square']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumbersIsSquareQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers)['is-square']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersIsSquareQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers['is-square'].get({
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

export function getNumbersIsTriangleQueryKey(
  options?: Parameters<(typeof client.numbers)['is-triangle']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/is-triangle', keyArgs] as const
}

export function getNumbersIsTriangleQueryOptions(
  options?: Parameters<(typeof client.numbers)['is-triangle']['get']>[0],
) {
  return {
    queryKey: getNumbersIsTriangleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers['is-triangle'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers)['is-triangle']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.numbers)['is-triangle']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumbersIsTriangleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers)['is-triangle']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersIsTriangleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers['is-triangle'].get({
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

export function getNumbersNodQueryKey() {
  return ['numbers', '/numbers/nod'] as const
}

export function getNumbersNodQueryOptions(options?: Parameters<typeof client.numbers.nod.get>[0]) {
  return {
    queryKey: getNumbersNodQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.nod.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNumbersNod<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.nod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.nod.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.nod.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.numbers.nod.get>>, { error: null }>['data'],
          ReturnType<typeof getNumbersNodQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.nod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersNodQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.nod.get({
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

export function getNumbersNumeralChineseQueryKey(
  options?: Parameters<typeof client.numbers.numeral.chinese.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/numeral/chinese', keyArgs] as const
}

export function getNumbersNumeralChineseQueryOptions(
  options?: Parameters<typeof client.numbers.numeral.chinese.get>[0],
) {
  return {
    queryKey: getNumbersNumeralChineseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.numeral.chinese.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.numbers.numeral.chinese.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.numbers.numeral.chinese.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumbersNumeralChineseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.numeral.chinese.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersNumeralChineseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.numeral.chinese.get({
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

export function getNumbersNumeralEgyptianQueryKey(
  options?: Parameters<typeof client.numbers.numeral.egyptian.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/numeral/egyptian', keyArgs] as const
}

export function getNumbersNumeralEgyptianQueryOptions(
  options?: Parameters<typeof client.numbers.numeral.egyptian.get>[0],
) {
  return {
    queryKey: getNumbersNumeralEgyptianQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.numeral.egyptian.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.numbers.numeral.egyptian.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.numbers.numeral.egyptian.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumbersNumeralEgyptianQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.numeral.egyptian.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersNumeralEgyptianQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.numeral.egyptian.get({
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

export function getNumbersNumeralRomanQueryKey(
  options?: Parameters<typeof client.numbers.numeral.roman.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/numeral/roman', keyArgs] as const
}

export function getNumbersNumeralRomanQueryOptions(
  options?: Parameters<typeof client.numbers.numeral.roman.get>[0],
) {
  return {
    queryKey: getNumbersNumeralRomanQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.numeral.roman.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.numbers.numeral.roman.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.numbers.numeral.roman.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumbersNumeralRomanQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.numeral.roman.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersNumeralRomanQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.numeral.roman.get({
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

export function getNumbersOrdinalQueryKey(
  options?: Parameters<typeof client.numbers.ordinal.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/ordinal', keyArgs] as const
}

export function getNumbersOrdinalQueryOptions(
  options?: Parameters<typeof client.numbers.ordinal.get>[0],
) {
  return {
    queryKey: getNumbersOrdinalQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.ordinal.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNumbersOrdinal<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.ordinal.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.ordinal.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.ordinal.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.numbers.ordinal.get>>, { error: null }>['data'],
          ReturnType<typeof getNumbersOrdinalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.ordinal.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersOrdinalQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.ordinal.get({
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

export function getNumbersPiQueryKey(options?: Parameters<typeof client.numbers.pi.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/pi', keyArgs] as const
}

export function getNumbersPiQueryOptions(options?: Parameters<typeof client.numbers.pi.get>[0]) {
  return {
    queryKey: getNumbersPiQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.pi.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNumbersPi<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.pi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.pi.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.pi.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.numbers.pi.get>>, { error: null }>['data'],
          ReturnType<typeof getNumbersPiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.pi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersPiQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.pi.get({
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

export function getNumbersPrimeFactorsQueryKey(
  options?: Parameters<typeof client.numbers.prime.factors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/prime/factors', keyArgs] as const
}

export function getNumbersPrimeFactorsQueryOptions(
  options?: Parameters<typeof client.numbers.prime.factors.get>[0],
) {
  return {
    queryKey: getNumbersPrimeFactorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.prime.factors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.numbers.prime.factors.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.numbers.prime.factors.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumbersPrimeFactorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.prime.factors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersPrimeFactorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.prime.factors.get({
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

export function getNumbersPrimeIsFermatPrimeQueryKey(
  options?: Parameters<(typeof client.numbers.prime)['is-fermat-prime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/prime/is-fermat-prime', keyArgs] as const
}

export function getNumbersPrimeIsFermatPrimeQueryOptions(
  options?: Parameters<(typeof client.numbers.prime)['is-fermat-prime']['get']>[0],
) {
  return {
    queryKey: getNumbersPrimeIsFermatPrimeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.prime['is-fermat-prime'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-fermat-prime']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-fermat-prime']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumbersPrimeIsFermatPrimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-fermat-prime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersPrimeIsFermatPrimeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.prime['is-fermat-prime'].get({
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

export function getNumbersPrimeIsFibonacciPrimeQueryKey(
  options?: Parameters<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/prime/is-fibonacci-prime', keyArgs] as const
}

export function getNumbersPrimeIsFibonacciPrimeQueryOptions(
  options?: Parameters<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>[0],
) {
  return {
    queryKey: getNumbersPrimeIsFibonacciPrimeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.prime['is-fibonacci-prime'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumbersPrimeIsFibonacciPrimeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getNumbersPrimeIsFibonacciPrimeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.prime['is-fibonacci-prime'].get({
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

export function getNumbersPrimeIsMersennePrimeQueryKey(
  options?: Parameters<(typeof client.numbers.prime)['is-mersenne-prime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/prime/is-mersenne-prime', keyArgs] as const
}

export function getNumbersPrimeIsMersennePrimeQueryOptions(
  options?: Parameters<(typeof client.numbers.prime)['is-mersenne-prime']['get']>[0],
) {
  return {
    queryKey: getNumbersPrimeIsMersennePrimeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.prime['is-mersenne-prime'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-mersenne-prime']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-mersenne-prime']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumbersPrimeIsMersennePrimeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getNumbersPrimeIsMersennePrimeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.prime['is-mersenne-prime'].get({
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

export function getNumbersPrimeIsPartitionPrimeQueryKey(
  options?: Parameters<(typeof client.numbers.prime)['is-partition-prime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/prime/is-partition-prime', keyArgs] as const
}

export function getNumbersPrimeIsPartitionPrimeQueryOptions(
  options?: Parameters<(typeof client.numbers.prime)['is-partition-prime']['get']>[0],
) {
  return {
    queryKey: getNumbersPrimeIsPartitionPrimeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.prime['is-partition-prime'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-partition-prime']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-partition-prime']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumbersPrimeIsPartitionPrimeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getNumbersPrimeIsPartitionPrimeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.prime['is-partition-prime'].get({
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

export function getNumbersPrimeIsPellPrimeQueryKey(
  options?: Parameters<(typeof client.numbers.prime)['is-pell-prime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/prime/is-pell-prime', keyArgs] as const
}

export function getNumbersPrimeIsPellPrimeQueryOptions(
  options?: Parameters<(typeof client.numbers.prime)['is-pell-prime']['get']>[0],
) {
  return {
    queryKey: getNumbersPrimeIsPellPrimeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.prime['is-pell-prime'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-pell-prime']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-pell-prime']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumbersPrimeIsPellPrimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-pell-prime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersPrimeIsPellPrimeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.prime['is-pell-prime'].get({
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

export function getNumbersPrimeIsPerfectQueryKey(
  options?: Parameters<(typeof client.numbers.prime)['is-perfect']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/prime/is-perfect', keyArgs] as const
}

export function getNumbersPrimeIsPerfectQueryOptions(
  options?: Parameters<(typeof client.numbers.prime)['is-perfect']['get']>[0],
) {
  return {
    queryKey: getNumbersPrimeIsPerfectQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.prime['is-perfect'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-perfect']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-perfect']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumbersPrimeIsPerfectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-perfect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersPrimeIsPerfectQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.prime['is-perfect'].get({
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

export function getNumbersPrimeIsPrimeQueryKey(
  options?: Parameters<(typeof client.numbers.prime)['is-prime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/prime/is-prime', keyArgs] as const
}

export function getNumbersPrimeIsPrimeQueryOptions(
  options?: Parameters<(typeof client.numbers.prime)['is-prime']['get']>[0],
) {
  return {
    queryKey: getNumbersPrimeIsPrimeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.prime['is-prime'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-prime']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-prime']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumbersPrimeIsPrimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-prime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersPrimeIsPrimeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.prime['is-prime'].get({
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

export function getNumbersRandomQueryKey(
  options?: Parameters<typeof client.numbers.random.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['numbers', '/numbers/random', keyArgs] as const
}

export function getNumbersRandomQueryOptions(
  options?: Parameters<typeof client.numbers.random.get>[0],
) {
  return {
    queryKey: getNumbersRandomQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNumbersRandom<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.random.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.numbers.random.get>>, { error: null }>['data'],
          ReturnType<typeof getNumbersRandomQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersRandomQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.random.get({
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
