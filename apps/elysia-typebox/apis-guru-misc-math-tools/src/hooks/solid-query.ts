import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createNumbersBase<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.base.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.base.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.base.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersBaseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.base.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNumbersBaseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersBaseBinary<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.base.binary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.base.binary.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.numbers.base.binary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersBaseBinaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.base.binary.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNumbersBaseBinaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersBaseHex<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.base.hex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.base.hex.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.base.hex.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersBaseHexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.base.hex.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNumbersBaseHexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersBaseOctal<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.base.octal.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.base.octal.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.numbers.base.octal.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersBaseOctalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.base.octal.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNumbersBaseOctalQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersCardinal<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.cardinal.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.cardinal.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.cardinal.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersCardinalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.cardinal.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersCardinalQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersCurrency<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.currency.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.currency.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.currency.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersCurrencyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.currency.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersCurrencyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersFact<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.fact.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.fact.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.fact.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersFactQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.numbers.fact.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNumbersFactQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersIsCube<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers)['is-cube']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.numbers)['is-cube']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers)['is-cube']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersIsCubeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers)['is-cube']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersIsCubeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersIsPalindrome<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers)['is-palindrome']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers)['is-palindrome']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers)['is-palindrome']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersIsPalindromeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers)['is-palindrome']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersIsPalindromeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersIsSquare<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers)['is-square']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.numbers)['is-square']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers)['is-square']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersIsSquareQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers)['is-square']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersIsSquareQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersIsTriangle<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers)['is-triangle']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers)['is-triangle']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers)['is-triangle']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersIsTriangleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers)['is-triangle']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersIsTriangleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersNod<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.nod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.nod.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.nod.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersNodQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.nod.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersNodQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersNumeralChinese<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.numeral.chinese.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.numeral.chinese.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.numbers.numeral.chinese.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersNumeralChineseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.numeral.chinese.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersNumeralChineseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersNumeralEgyptian<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.numeral.egyptian.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.numeral.egyptian.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.numbers.numeral.egyptian.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersNumeralEgyptianQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.numeral.egyptian.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersNumeralEgyptianQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersNumeralRoman<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.numeral.roman.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.numeral.roman.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.numbers.numeral.roman.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersNumeralRomanQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.numeral.roman.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersNumeralRomanQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersOrdinal<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.ordinal.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.ordinal.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.ordinal.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersOrdinalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.ordinal.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersOrdinalQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersPi<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.pi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.pi.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.pi.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersPiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.pi.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersPiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersPrimeFactors<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.prime.factors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.prime.factors.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.numbers.prime.factors.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersPrimeFactorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.prime.factors.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersPrimeFactorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersPrimeIsFermatPrime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-fermat-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-fermat-prime']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-fermat-prime']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersPrimeIsFermatPrimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-fermat-prime']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersPrimeIsFermatPrimeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersPrimeIsFibonacciPrime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersPrimeIsFibonacciPrimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-fibonacci-prime']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNumbersPrimeIsFibonacciPrimeQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createNumbersPrimeIsMersennePrime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-mersenne-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-mersenne-prime']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-mersenne-prime']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersPrimeIsMersennePrimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-mersenne-prime']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersPrimeIsMersennePrimeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersPrimeIsPartitionPrime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-partition-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-partition-prime']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-partition-prime']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersPrimeIsPartitionPrimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-partition-prime']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNumbersPrimeIsPartitionPrimeQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createNumbersPrimeIsPellPrime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-pell-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-pell-prime']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-pell-prime']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersPrimeIsPellPrimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-pell-prime']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersPrimeIsPellPrimeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersPrimeIsPerfect<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-perfect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-perfect']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-perfect']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersPrimeIsPerfectQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-perfect']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersPrimeIsPerfectQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersPrimeIsPrime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-prime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.numbers.prime)['is-prime']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.numbers.prime)['is-prime']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersPrimeIsPrimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.numbers.prime)['is-prime']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersPrimeIsPrimeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNumbersRandom<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.random.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.random.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNumbersRandomQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.random.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumbersRandomQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
