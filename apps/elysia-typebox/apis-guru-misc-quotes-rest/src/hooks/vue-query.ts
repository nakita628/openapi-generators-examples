import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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

export function getQodQueryKey(options?: Parameters<typeof client.qod.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['qod', '/qod', keyArgs] as const
}

export function getQodQueryOptions(options?: Parameters<typeof client.qod.get>[0]) {
  return {
    queryKey: getQodQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.qod.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQod<
  TData = Extract<Awaited<ReturnType<typeof client.qod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.qod.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.qod.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.qod.get>>, { error: null }>['data'],
          ReturnType<typeof getQodQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.qod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQodQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.qod.get({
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

export function getQodCategoriesQueryKey(
  options?: Parameters<typeof client.qod.categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['qod', '/qod/categories', keyArgs] as const
}

export function getQodCategoriesQueryOptions(
  options?: Parameters<typeof client.qod.categories.get>[0],
) {
  return {
    queryKey: getQodCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.qod.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQodCategories<
  TData = Extract<Awaited<ReturnType<typeof client.qod.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.qod.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.qod.categories.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.qod.categories.get>>, { error: null }>['data'],
          ReturnType<typeof getQodCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.qod.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQodCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.qod.categories.get({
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

export function getQodLanguagesQueryKey() {
  return ['qod', '/qod/languages'] as const
}

export function getQodLanguagesQueryOptions(
  options?: Parameters<typeof client.qod.languages.get>[0],
) {
  return {
    queryKey: getQodLanguagesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.qod.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQodLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.qod.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.qod.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.qod.languages.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.qod.languages.get>>, { error: null }>['data'],
          ReturnType<typeof getQodLanguagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.qod.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQodLanguagesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.qod.languages.get({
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

export function getQshowQueryKey(options: Parameters<typeof client.qshow.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['qshow', '/qshow', keyArgs] as const
}

export function getQshowQueryOptions(options: Parameters<typeof client.qshow.get>[0]) {
  return {
    queryKey: getQshowQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.qshow.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQshow<
  TData = Extract<Awaited<ReturnType<typeof client.qshow.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.qshow.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.qshow.get>>, { error: null }>['data'],
          ReturnType<typeof getQshowQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.qshow.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQshowQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.qshow.get({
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

export function getPutQshowMutationKey() {
  return ['qshow', '/qshow', 'PUT'] as const
}

export function getPutQshowMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.qshow.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.qshow.put>[0]
      options: Parameters<typeof client.qshow.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQshowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.qshow.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutQshow<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.qshow.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.qshow.put>[0]
            options: Parameters<typeof client.qshow.put>[1]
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
  const mutationDefaults = getPutQshowMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteQshowMutationKey() {
  return ['qshow', '/qshow', 'DELETE'] as const
}

export function getDeleteQshowMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.qshow.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.qshow.delete>[0]
      options: Parameters<typeof client.qshow.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteQshowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.qshow.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteQshow<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.qshow.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.qshow.delete>[0]
            options: Parameters<typeof client.qshow.delete>[1]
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
  const mutationDefaults = getDeleteQshowMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchQshowMutationKey() {
  return ['qshow', '/qshow', 'PATCH'] as const
}

export function getPatchQshowMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.qshow.patch>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.qshow.patch>[0]
      options: Parameters<typeof client.qshow.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchQshowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.qshow.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchQshow<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.qshow.patch>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.qshow.patch>[0]
            options: Parameters<typeof client.qshow.patch>[1]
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
  const mutationDefaults = getPatchQshowMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQshowListQueryKey(options?: Parameters<typeof client.qshow.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['qshow', '/qshow/list', keyArgs] as const
}

export function getQshowListQueryOptions(options?: Parameters<typeof client.qshow.list.get>[0]) {
  return {
    queryKey: getQshowListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.qshow.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQshowList<
  TData = Extract<Awaited<ReturnType<typeof client.qshow.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.qshow.list.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.qshow.list.get>>, { error: null }>['data'],
          ReturnType<typeof getQshowListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.qshow.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQshowListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.qshow.list.get({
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

export function getQshowQuotesQueryKey(options: Parameters<typeof client.qshow.quotes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['qshow', '/qshow/quotes', keyArgs] as const
}

export function getQshowQuotesQueryOptions(options: Parameters<typeof client.qshow.quotes.get>[0]) {
  return {
    queryKey: getQshowQuotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.qshow.quotes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQshowQuotes<
  TData = Extract<Awaited<ReturnType<typeof client.qshow.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.quotes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.qshow.quotes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.qshow.quotes.get>>, { error: null }>['data'],
          ReturnType<typeof getQshowQuotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.qshow.quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQshowQuotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.qshow.quotes.get({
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

export function getPostQshowQuotesAddMutationKey() {
  return ['qshow', '/qshow/quotes/add', 'POST'] as const
}

export function getPostQshowQuotesAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.quotes.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.qshow.quotes.add.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.qshow.quotes.add.post>[0]
      options: Parameters<typeof client.qshow.quotes.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQshowQuotesAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.qshow.quotes.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQshowQuotesAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.quotes.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.qshow.quotes.add.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.qshow.quotes.add.post>[0]
            options: Parameters<typeof client.qshow.quotes.add.post>[1]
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
  const mutationDefaults = getPostQshowQuotesAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQshowQuotesRemoveMutationKey() {
  return ['qshow', '/qshow/quotes/remove', 'POST'] as const
}

export function getPostQshowQuotesRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.quotes.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.qshow.quotes.remove.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.qshow.quotes.remove.post>[0]
      options: Parameters<typeof client.qshow.quotes.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQshowQuotesRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.qshow.quotes.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQshowQuotesRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.qshow.quotes.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.qshow.quotes.remove.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.qshow.quotes.remove.post>[0]
            options: Parameters<typeof client.qshow.quotes.remove.post>[1]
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
  const mutationDefaults = getPostQshowQuotesRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQuoteQueryKey(options?: Parameters<typeof client.quote.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote', keyArgs] as const
}

export function getQuoteQueryOptions(options?: Parameters<typeof client.quote.get>[0]) {
  return {
    queryKey: getQuoteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quote.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuote<
  TData = Extract<Awaited<ReturnType<typeof client.quote.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quote.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.quote.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.quote.get>>, { error: null }>['data'],
          ReturnType<typeof getQuoteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quote.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuoteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quote.get({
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

export function getPutQuoteMutationKey() {
  return ['quote', '/quote', 'PUT'] as const
}

export function getPutQuoteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quote.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.put>[0]
      options: Parameters<typeof client.quote.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutQuote<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quote.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.put>[0]
            options: Parameters<typeof client.quote.put>[1]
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
  const mutationDefaults = getPutQuoteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQuoteMutationKey() {
  return ['quote', '/quote', 'POST'] as const
}

export function getPostQuoteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quote.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.post>[0]
      options: Parameters<typeof client.quote.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuote<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quote.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.post>[0]
            options: Parameters<typeof client.quote.post>[1]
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
  const mutationDefaults = getPostQuoteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteQuoteMutationKey() {
  return ['quote', '/quote', 'DELETE'] as const
}

export function getDeleteQuoteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quote.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.delete>[0]
      options: Parameters<typeof client.quote.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteQuoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteQuote<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quote.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.delete>[0]
            options: Parameters<typeof client.quote.delete>[1]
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
  const mutationDefaults = getDeleteQuoteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchQuoteMutationKey() {
  return ['quote', '/quote', 'PATCH'] as const
}

export function getPatchQuoteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quote.patch>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.patch>[0]
      options: Parameters<typeof client.quote.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchQuoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchQuote<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quote.patch>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.patch>[0]
            options: Parameters<typeof client.quote.patch>[1]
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
  const mutationDefaults = getPatchQuoteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQuoteAuthorsPopularQueryKey(
  options?: Parameters<typeof client.quote.authors.popular.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/authors/popular', keyArgs] as const
}

export function getQuoteAuthorsPopularQueryOptions(
  options?: Parameters<typeof client.quote.authors.popular.get>[0],
) {
  return {
    queryKey: getQuoteAuthorsPopularQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quote.authors.popular.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuoteAuthorsPopular<
  TData = Extract<
    Awaited<ReturnType<typeof client.quote.authors.popular.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quote.authors.popular.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.quote.authors.popular.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.quote.authors.popular.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuoteAuthorsPopularQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quote.authors.popular.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuoteAuthorsPopularQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quote.authors.popular.get({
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

export function getQuoteAuthorsSearchQueryKey(
  options?: Parameters<typeof client.quote.authors.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/authors/search', keyArgs] as const
}

export function getQuoteAuthorsSearchQueryOptions(
  options?: Parameters<typeof client.quote.authors.search.get>[0],
) {
  return {
    queryKey: getQuoteAuthorsSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quote.authors.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuoteAuthorsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.quote.authors.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quote.authors.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.quote.authors.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.quote.authors.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuoteAuthorsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quote.authors.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuoteAuthorsSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quote.authors.search.get({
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

export function getQuoteCategoriesPopularQueryKey(
  options?: Parameters<typeof client.quote.categories.popular.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/categories/popular', keyArgs] as const
}

export function getQuoteCategoriesPopularQueryOptions(
  options?: Parameters<typeof client.quote.categories.popular.get>[0],
) {
  return {
    queryKey: getQuoteCategoriesPopularQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quote.categories.popular.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuoteCategoriesPopular<
  TData = Extract<
    Awaited<ReturnType<typeof client.quote.categories.popular.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quote.categories.popular.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.quote.categories.popular.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.quote.categories.popular.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuoteCategoriesPopularQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quote.categories.popular.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuoteCategoriesPopularQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quote.categories.popular.get({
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

export function getQuoteCategoriesSearchQueryKey(
  options?: Parameters<typeof client.quote.categories.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/categories/search', keyArgs] as const
}

export function getQuoteCategoriesSearchQueryOptions(
  options?: Parameters<typeof client.quote.categories.search.get>[0],
) {
  return {
    queryKey: getQuoteCategoriesSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quote.categories.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuoteCategoriesSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.quote.categories.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quote.categories.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.quote.categories.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.quote.categories.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuoteCategoriesSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quote.categories.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuoteCategoriesSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quote.categories.search.get({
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

export function getPutQuoteDislikeMutationKey() {
  return ['quote', '/quote/dislike', 'PUT'] as const
}

export function getPutQuoteDislikeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.dislike.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quote.dislike.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.dislike.put>[0]
      options: Parameters<typeof client.quote.dislike.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuoteDislikeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.dislike.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutQuoteDislike<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.dislike.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quote.dislike.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.dislike.put>[0]
            options: Parameters<typeof client.quote.dislike.put>[1]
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
  const mutationDefaults = getPutQuoteDislikeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQuoteDislikeMutationKey() {
  return ['quote', '/quote/dislike', 'POST'] as const
}

export function getPostQuoteDislikeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.dislike.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quote.dislike.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.dislike.post>[0]
      options: Parameters<typeof client.quote.dislike.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuoteDislikeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.dislike.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuoteDislike<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.dislike.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quote.dislike.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.dislike.post>[0]
            options: Parameters<typeof client.quote.dislike.post>[1]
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
  const mutationDefaults = getPostQuoteDislikeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteQuoteDislikeMutationKey() {
  return ['quote', '/quote/dislike', 'DELETE'] as const
}

export function getDeleteQuoteDislikeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.dislike.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quote.dislike.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.dislike.delete>[0]
      options: Parameters<typeof client.quote.dislike.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteQuoteDislikeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.dislike.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteQuoteDislike<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.dislike.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quote.dislike.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.dislike.delete>[0]
            options: Parameters<typeof client.quote.dislike.delete>[1]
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
  const mutationDefaults = getDeleteQuoteDislikeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQuoteImageQueryKey(options: Parameters<typeof client.quote.image.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/image', keyArgs] as const
}

export function getQuoteImageQueryOptions(options: Parameters<typeof client.quote.image.get>[0]) {
  return {
    queryKey: getQuoteImageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quote.image.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuoteImage<
  TData = Extract<Awaited<ReturnType<typeof client.quote.image.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.quote.image.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.quote.image.get>>, { error: null }>['data'],
          ReturnType<typeof getQuoteImageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.quote.image.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuoteImageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quote.image.get({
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

export function getPutQuoteImageMutationKey() {
  return ['quote', '/quote/image', 'PUT'] as const
}

export function getPutQuoteImageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quote.image.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.image.put>[0]
      options: Parameters<typeof client.quote.image.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuoteImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.image.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutQuoteImage<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quote.image.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.image.put>[0]
            options: Parameters<typeof client.quote.image.put>[1]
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
  const mutationDefaults = getPutQuoteImageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteQuoteImageMutationKey() {
  return ['quote', '/quote/image', 'DELETE'] as const
}

export function getDeleteQuoteImageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quote.image.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.image.delete>[0]
      options: Parameters<typeof client.quote.image.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteQuoteImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.image.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteQuoteImage<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quote.image.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.image.delete>[0]
            options: Parameters<typeof client.quote.image.delete>[1]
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
  const mutationDefaults = getDeleteQuoteImageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQuoteImageBackgroundMutationKey() {
  return ['quote', '/quote/image/background', 'POST'] as const
}

export function getPostQuoteImageBackgroundMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.background.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.quote.image.background.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.quote.image.background.post>[0]
      options?: Parameters<typeof client.quote.image.background.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuoteImageBackgroundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.image.background.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuoteImageBackground<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.background.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.quote.image.background.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.quote.image.background.post>[0]
            options?: Parameters<typeof client.quote.image.background.post>[1]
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
  const mutationDefaults = getPostQuoteImageBackgroundMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteQuoteImageBackgroundMutationKey() {
  return ['quote', '/quote/image/background', 'DELETE'] as const
}

export function getDeleteQuoteImageBackgroundMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.background.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.quote.image.background.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.image.background.delete>[0]
      options: Parameters<typeof client.quote.image.background.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteQuoteImageBackgroundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.image.background.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteQuoteImageBackground<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.background.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.quote.image.background.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.image.background.delete>[0]
            options: Parameters<typeof client.quote.image.background.delete>[1]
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
  const mutationDefaults = getDeleteQuoteImageBackgroundMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQuoteImageBackgroundListQueryKey(
  options?: Parameters<typeof client.quote.image.background.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/image/background/list', keyArgs] as const
}

export function getQuoteImageBackgroundListQueryOptions(
  options?: Parameters<typeof client.quote.image.background.list.get>[0],
) {
  return {
    queryKey: getQuoteImageBackgroundListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quote.image.background.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuoteImageBackgroundList<
  TData = Extract<
    Awaited<ReturnType<typeof client.quote.image.background.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.quote.image.background.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.quote.image.background.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.quote.image.background.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuoteImageBackgroundListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quote.image.background.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuoteImageBackgroundListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quote.image.background.list.get({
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

export function getQuoteImageBackgroundSearchQueryKey(
  options?: Parameters<typeof client.quote.image.background.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/image/background/search', keyArgs] as const
}

export function getQuoteImageBackgroundSearchQueryOptions(
  options?: Parameters<typeof client.quote.image.background.search.get>[0],
) {
  return {
    queryKey: getQuoteImageBackgroundSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quote.image.background.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuoteImageBackgroundSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.quote.image.background.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.quote.image.background.search.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.quote.image.background.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.quote.image.background.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuoteImageBackgroundSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quote.image.background.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuoteImageBackgroundSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quote.image.background.search.get({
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

export function getPostQuoteImageBackgroundTagsAddMutationKey() {
  return ['quote', '/quote/image/background/tags/add', 'POST'] as const
}

export function getPostQuoteImageBackgroundTagsAddMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.quote.image.background.tags.add.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.quote.image.background.tags.add.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.image.background.tags.add.post>[0]
      options: Parameters<typeof client.quote.image.background.tags.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuoteImageBackgroundTagsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.image.background.tags.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuoteImageBackgroundTagsAdd<
  TError = Exclude<
    Awaited<ReturnType<typeof client.quote.image.background.tags.add.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.quote.image.background.tags.add.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.image.background.tags.add.post>[0]
            options: Parameters<typeof client.quote.image.background.tags.add.post>[1]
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
  const mutationDefaults = getPostQuoteImageBackgroundTagsAddMutationOptions<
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

export function getPostQuoteImageBackgroundTagsRemoveMutationKey() {
  return ['quote', '/quote/image/background/tags/remove', 'POST'] as const
}

export function getPostQuoteImageBackgroundTagsRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.quote.image.background.tags.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.quote.image.background.tags.remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.image.background.tags.remove.post>[0]
      options: Parameters<typeof client.quote.image.background.tags.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuoteImageBackgroundTagsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.image.background.tags.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuoteImageBackgroundTagsRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.quote.image.background.tags.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.quote.image.background.tags.remove.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.image.background.tags.remove.post>[0]
            options: Parameters<typeof client.quote.image.background.tags.remove.post>[1]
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
  const mutationDefaults = getPostQuoteImageBackgroundTagsRemoveMutationOptions<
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

export function getPostQuoteImageFontMutationKey() {
  return ['quote', '/quote/image/font', 'POST'] as const
}

export function getPostQuoteImageFontMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.font.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quote.image.font.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.quote.image.font.post>[0]
      options?: Parameters<typeof client.quote.image.font.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuoteImageFontMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.image.font.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuoteImageFont<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.font.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.quote.image.font.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.quote.image.font.post>[0]
            options?: Parameters<typeof client.quote.image.font.post>[1]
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
  const mutationDefaults = getPostQuoteImageFontMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteQuoteImageFontMutationKey() {
  return ['quote', '/quote/image/font', 'DELETE'] as const
}

export function getDeleteQuoteImageFontMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.font.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quote.image.font.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.image.font.delete>[0]
      options: Parameters<typeof client.quote.image.font.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteQuoteImageFontMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.image.font.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteQuoteImageFont<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.font.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.quote.image.font.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.image.font.delete>[0]
            options: Parameters<typeof client.quote.image.font.delete>[1]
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
  const mutationDefaults = getDeleteQuoteImageFontMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQuoteImageFontListQueryKey(
  options?: Parameters<typeof client.quote.image.font.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/image/font/list', keyArgs] as const
}

export function getQuoteImageFontListQueryOptions(
  options?: Parameters<typeof client.quote.image.font.list.get>[0],
) {
  return {
    queryKey: getQuoteImageFontListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quote.image.font.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuoteImageFontList<
  TData = Extract<
    Awaited<ReturnType<typeof client.quote.image.font.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.font.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.quote.image.font.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.quote.image.font.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuoteImageFontListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quote.image.font.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuoteImageFontListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quote.image.font.list.get({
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

export function getQuoteImageFontSearchQueryKey(
  options?: Parameters<typeof client.quote.image.font.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/image/font/search', keyArgs] as const
}

export function getQuoteImageFontSearchQueryOptions(
  options?: Parameters<typeof client.quote.image.font.search.get>[0],
) {
  return {
    queryKey: getQuoteImageFontSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quote.image.font.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuoteImageFontSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.quote.image.font.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.font.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.quote.image.font.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.quote.image.font.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuoteImageFontSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quote.image.font.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuoteImageFontSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quote.image.font.search.get({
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

export function getPostQuoteImageFontTagsAddMutationKey() {
  return ['quote', '/quote/image/font/tags/add', 'POST'] as const
}

export function getPostQuoteImageFontTagsAddMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.quote.image.font.tags.add.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.quote.image.font.tags.add.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.image.font.tags.add.post>[0]
      options: Parameters<typeof client.quote.image.font.tags.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuoteImageFontTagsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.image.font.tags.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuoteImageFontTagsAdd<
  TError = Exclude<
    Awaited<ReturnType<typeof client.quote.image.font.tags.add.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.quote.image.font.tags.add.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.image.font.tags.add.post>[0]
            options: Parameters<typeof client.quote.image.font.tags.add.post>[1]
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
  const mutationDefaults = getPostQuoteImageFontTagsAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQuoteImageFontTagsRemoveMutationKey() {
  return ['quote', '/quote/image/font/tags/remove', 'POST'] as const
}

export function getPostQuoteImageFontTagsRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.quote.image.font.tags.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.quote.image.font.tags.remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.image.font.tags.remove.post>[0]
      options: Parameters<typeof client.quote.image.font.tags.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuoteImageFontTagsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.image.font.tags.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuoteImageFontTagsRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.quote.image.font.tags.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.quote.image.font.tags.remove.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.image.font.tags.remove.post>[0]
            options: Parameters<typeof client.quote.image.font.tags.remove.post>[1]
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
  const mutationDefaults = getPostQuoteImageFontTagsRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQuoteImageSearchQueryKey(
  options?: Parameters<typeof client.quote.image.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/image/search', keyArgs] as const
}

export function getQuoteImageSearchQueryOptions(
  options?: Parameters<typeof client.quote.image.search.get>[0],
) {
  return {
    queryKey: getQuoteImageSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quote.image.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuoteImageSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.quote.image.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quote.image.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.quote.image.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.quote.image.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuoteImageSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quote.image.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuoteImageSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quote.image.search.get({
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

export function getPutQuoteLikeMutationKey() {
  return ['quote', '/quote/like', 'PUT'] as const
}

export function getPutQuoteLikeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.like.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quote.like.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.like.put>[0]
      options: Parameters<typeof client.quote.like.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuoteLikeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.like.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutQuoteLike<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.like.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quote.like.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.like.put>[0]
            options: Parameters<typeof client.quote.like.put>[1]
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
  const mutationDefaults = getPutQuoteLikeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQuoteLikeMutationKey() {
  return ['quote', '/quote/like', 'POST'] as const
}

export function getPostQuoteLikeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.like.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quote.like.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.like.post>[0]
      options: Parameters<typeof client.quote.like.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuoteLikeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.like.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuoteLike<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.like.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quote.like.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.like.post>[0]
            options: Parameters<typeof client.quote.like.post>[1]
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
  const mutationDefaults = getPostQuoteLikeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteQuoteLikeMutationKey() {
  return ['quote', '/quote/like', 'DELETE'] as const
}

export function getDeleteQuoteLikeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.like.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quote.like.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.like.delete>[0]
      options: Parameters<typeof client.quote.like.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteQuoteLikeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.like.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteQuoteLike<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.like.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quote.like.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.like.delete>[0]
            options: Parameters<typeof client.quote.like.delete>[1]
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
  const mutationDefaults = getDeleteQuoteLikeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQuoteListQueryKey(options?: Parameters<typeof client.quote.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/list', keyArgs] as const
}

export function getQuoteListQueryOptions(options?: Parameters<typeof client.quote.list.get>[0]) {
  return {
    queryKey: getQuoteListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quote.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuoteList<
  TData = Extract<Awaited<ReturnType<typeof client.quote.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quote.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.quote.list.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.quote.list.get>>, { error: null }>['data'],
          ReturnType<typeof getQuoteListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quote.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuoteListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quote.list.get({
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

export function getQuoteRandomQueryKey(options?: Parameters<typeof client.quote.random.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/random', keyArgs] as const
}

export function getQuoteRandomQueryOptions(
  options?: Parameters<typeof client.quote.random.get>[0],
) {
  return {
    queryKey: getQuoteRandomQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quote.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuoteRandom<
  TData = Extract<Awaited<ReturnType<typeof client.quote.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quote.random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.quote.random.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.quote.random.get>>, { error: null }>['data'],
          ReturnType<typeof getQuoteRandomQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quote.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuoteRandomQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quote.random.get({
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

export function getQuoteSearchQueryKey(options?: Parameters<typeof client.quote.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote/search', keyArgs] as const
}

export function getQuoteSearchQueryOptions(
  options?: Parameters<typeof client.quote.search.get>[0],
) {
  return {
    queryKey: getQuoteSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quote.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuoteSearch<
  TData = Extract<Awaited<ReturnType<typeof client.quote.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quote.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.quote.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.quote.search.get>>, { error: null }>['data'],
          ReturnType<typeof getQuoteSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quote.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuoteSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quote.search.get({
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

export function getPostQuoteTagsAddMutationKey() {
  return ['quote', '/quote/tags/add', 'POST'] as const
}

export function getPostQuoteTagsAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.tags.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quote.tags.add.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.tags.add.post>[0]
      options: Parameters<typeof client.quote.tags.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuoteTagsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.tags.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuoteTagsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.tags.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quote.tags.add.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.tags.add.post>[0]
            options: Parameters<typeof client.quote.tags.add.post>[1]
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
  const mutationDefaults = getPostQuoteTagsAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQuoteTagsRemoveMutationKey() {
  return ['quote', '/quote/tags/remove', 'POST'] as const
}

export function getPostQuoteTagsRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.tags.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quote.tags.remove.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.quote.tags.remove.post>[0]
      options: Parameters<typeof client.quote.tags.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuoteTagsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quote.tags.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuoteTagsRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.quote.tags.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.quote.tags.remove.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.quote.tags.remove.post>[0]
            options: Parameters<typeof client.quote.tags.remove.post>[1]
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
  const mutationDefaults = getPostQuoteTagsRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
