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

export function getSuggestionsKey() {
  return ['suggestions'] as const
}

export function getSuggestionsQueryKey(options: Parameters<typeof client.suggestions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggestions', '/suggestions', keyArgs] as const
}

export function getSuggestionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.suggestions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suggestions.get>>['error'], null>,
>(options: Parameters<typeof client.suggestions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.suggestions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSuggestionsQueryKey>
  >({
    queryKey: getSuggestionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suggestions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSuggestions<
  TData = Extract<Awaited<ReturnType<typeof client.suggestions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suggestions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.suggestions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuggestions<
  TData = Extract<Awaited<ReturnType<typeof client.suggestions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suggestions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.suggestions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSuggestionsConfigurationQueryKey(
  options: Parameters<typeof client.suggestions.configuration.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggestions', '/suggestions/configuration', keyArgs] as const
}

export function getSuggestionsConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.suggestions.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suggestions.configuration.get>>['error'], null>,
>(options: Parameters<typeof client.suggestions.configuration.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.suggestions.configuration.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuggestionsConfigurationQueryKey>
  >({
    queryKey: getSuggestionsConfigurationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suggestions.configuration.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSuggestionsConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.suggestions.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suggestions.configuration.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.suggestions.configuration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestionsConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.suggestions.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSuggestionsConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuggestionsConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.suggestions.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suggestions.configuration.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.suggestions.configuration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestionsConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.suggestions.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSuggestionsConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSuggestionsConfigurationMutationKey() {
  return ['suggestions', '/suggestions/configuration', 'PUT'] as const
}

export function getPutSuggestionsConfigurationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.suggestions.configuration.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.suggestions.configuration.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.suggestions.configuration.put>[0]
      options: Parameters<typeof client.suggestions.configuration.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSuggestionsConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suggestions.configuration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSuggestionsConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.suggestions.configuration.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.suggestions.configuration.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.suggestions.configuration.put>[0]
          options: Parameters<typeof client.suggestions.configuration.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSuggestionsConfigurationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSuggestionsConfigurationAutoapprovalToggleQueryKey(
  options: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggestions', '/suggestions/configuration/autoapproval/toggle', keyArgs] as const
}

export function getSuggestionsConfigurationAutoapprovalToggleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuggestionsConfigurationAutoapprovalToggleQueryKey>
  >({
    queryKey: getSuggestionsConfigurationAutoapprovalToggleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suggestions.configuration.autoapproval.toggle.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSuggestionsConfigurationAutoapprovalToggle<
  TData = Extract<
    Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestionsConfigurationAutoapprovalToggleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSuggestionsConfigurationAutoapprovalToggleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSuggestionsConfigurationAutoapprovalToggle<
  TData = Extract<
    Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestionsConfigurationAutoapprovalToggleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSuggestionsConfigurationAutoapprovalToggleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSuggestionsConfigurationAutoapprovalToggleMutationKey() {
  return ['suggestions', '/suggestions/configuration/autoapproval/toggle', 'PUT'] as const
}

export function getPutSuggestionsConfigurationAutoapprovalToggleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.put>[0]
      options: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSuggestionsConfigurationAutoapprovalToggleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suggestions.configuration.autoapproval.toggle.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutSuggestionsConfigurationAutoapprovalToggle<
  TError = Exclude<
    Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.put>[0]
          options: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSuggestionsConfigurationAutoapprovalToggleMutationOptions<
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

export function getPutSuggestionsConfigurationAutoapprovalToggleSellerSellerIdMutationKey() {
  return [
    'suggestions',
    '/suggestions/configuration/autoapproval/toggle/seller/{sellerId}',
    'PUT',
  ] as const
}

export function getPutSuggestionsConfigurationAutoapprovalToggleSellerSellerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.seller>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.seller>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.seller>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.seller>['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.seller>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSuggestionsConfigurationAutoapprovalToggleSellerSellerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suggestions.configuration.autoapproval.toggle
        .seller(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSuggestionsConfigurationAutoapprovalToggleSellerSellerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.seller>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.seller>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.seller>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.seller>['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.seller>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutSuggestionsConfigurationAutoapprovalToggleSellerSellerIdMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSuggestionsConfigurationSellerSellerIdQueryKey(
  params: Parameters<typeof client.suggestions.configuration.seller>[0],
  options: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggestions', '/suggestions/configuration/seller/{sellerId}', params, keyArgs] as const
}

export function getSuggestionsConfigurationSellerSellerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions.configuration.seller>[0],
  options: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuggestionsConfigurationSellerSellerIdQueryKey>
  >({
    queryKey: getSuggestionsConfigurationSellerSellerIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suggestions.configuration
        .seller(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSuggestionsConfigurationSellerSellerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions.configuration.seller>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestionsConfigurationSellerSellerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSuggestionsConfigurationSellerSellerIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSuggestionsConfigurationSellerSellerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions.configuration.seller>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestionsConfigurationSellerSellerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSuggestionsConfigurationSellerSellerIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSuggestionsConfigurationSellerSellerIdMutationKey() {
  return ['suggestions', '/suggestions/configuration/seller/{sellerId}', 'PUT'] as const
}

export function getPutSuggestionsConfigurationSellerSellerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.suggestions.configuration.seller>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['put']>[0]
      options: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSuggestionsConfigurationSellerSellerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suggestions.configuration
        .seller(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSuggestionsConfigurationSellerSellerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.suggestions.configuration.seller>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['put']>[0]
          options: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSuggestionsConfigurationSellerSellerIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSuggestionsMatchesActionActionNameMutationKey() {
  return ['suggestions', '/suggestions/matches/action/{actionName}', 'PUT'] as const
}

export function getPutSuggestionsMatchesActionActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suggestions.matches.action>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.suggestions.matches.action>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suggestions.matches.action>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.suggestions.matches.action>['put']>[0]
      options: Parameters<ReturnType<typeof client.suggestions.matches.action>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSuggestionsMatchesActionActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suggestions.matches.action(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSuggestionsMatchesActionActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suggestions.matches.action>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.suggestions.matches.action>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suggestions.matches.action>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.suggestions.matches.action>['put']>[0]
          options: Parameters<ReturnType<typeof client.suggestions.matches.action>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSuggestionsMatchesActionActionNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSuggestionsSellerIdSellerSkuIdQueryKey(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggestions', '/suggestions/{sellerId}/{sellerSkuId}', params, params2, keyArgs] as const
}

export function getSuggestionsSellerIdSellerSkuIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuggestionsSellerIdSellerSkuIdQueryKey>
  >({
    queryKey: getSuggestionsSellerIdSellerSkuIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .suggestions(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSuggestionsSellerIdSellerSkuId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestionsSellerIdSellerSkuIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSuggestionsSellerIdSellerSkuIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSuggestionsSellerIdSellerSkuId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestionsSellerIdSellerSkuIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSuggestionsSellerIdSellerSkuIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSuggestionsSellerIdSellerSkuIdMutationKey() {
  return ['suggestions', '/suggestions/{sellerId}/{sellerSkuId}', 'PUT'] as const
}

export function getPutSuggestionsSellerIdSellerSkuIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSuggestionsSellerIdSellerSkuIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suggestions(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSuggestionsSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['put']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSuggestionsSellerIdSellerSkuIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSuggestionsSellerIdSellerSkuIdMutationKey() {
  return ['suggestions', '/suggestions/{sellerId}/{sellerSkuId}', 'DELETE'] as const
}

export function getDeleteSuggestionsSellerIdSellerSkuIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSuggestionsSellerIdSellerSkuIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suggestions(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSuggestionsSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSuggestionsSellerIdSellerSkuIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSuggestionsSellerIdSellerskuidVersionsQueryKey(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'suggestions',
    '/suggestions/{sellerId}/{sellerskuid}/versions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getSuggestionsSellerIdSellerskuidVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuggestionsSellerIdSellerskuidVersionsQueryKey>
  >({
    queryKey: getSuggestionsSellerIdSellerskuidVersionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .suggestions(params)(params2)
        .versions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSuggestionsSellerIdSellerskuidVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestionsSellerIdSellerskuidVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSuggestionsSellerIdSellerskuidVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSuggestionsSellerIdSellerskuidVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestionsSellerIdSellerskuidVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSuggestionsSellerIdSellerskuidVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSuggestionsSellerIdSellerskuidVersionsVersionQueryKey(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'suggestions',
    '/suggestions/{sellerId}/{sellerskuid}/versions/{version}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getSuggestionsSellerIdSellerskuidVersionsVersionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuggestionsSellerIdSellerskuidVersionsVersionQueryKey>
  >({
    queryKey: getSuggestionsSellerIdSellerskuidVersionsVersionQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .suggestions(params)(params2)
        .versions(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSuggestionsSellerIdSellerskuidVersionsVersion<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestionsSellerIdSellerskuidVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSuggestionsSellerIdSellerskuidVersionsVersionQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSuggestionsSellerIdSellerskuidVersionsVersion<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestionsSellerIdSellerskuidVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSuggestionsSellerIdSellerskuidVersionsVersionQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchidMutationKey() {
  return [
    'suggestions',
    '/suggestions/{sellerId}/{sellerskuid}/versions/{version}/matches/{matchid}',
    'PUT',
  ] as const
}

export function getPutSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
        >['put']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .suggestions(params)(params2)
        .versions(params3)
        .matches(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.suggestions>[0],
  params2: Parameters<ReturnType<typeof client.suggestions>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
            >['put']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchidMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
