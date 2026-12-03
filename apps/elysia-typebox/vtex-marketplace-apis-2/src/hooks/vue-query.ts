import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getSuggestionsKey() {
  return ['suggestions'] as const
}

export function getSuggestionsQueryKey(options: Parameters<typeof client.suggestions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggestions', '/suggestions', keyArgs] as const
}

export function getSuggestionsQueryOptions(options: Parameters<typeof client.suggestions.get>[0]) {
  return {
    queryKey: getSuggestionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.suggestions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSuggestions<
  TData = Extract<Awaited<ReturnType<typeof client.suggestions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suggestions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.suggestions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.suggestions.get>>, { error: null }>['data'],
          ReturnType<typeof getSuggestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSuggestionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.suggestions.get({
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

export function getSuggestionsConfigurationQueryKey(
  options: Parameters<typeof client.suggestions.configuration.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggestions', '/suggestions/configuration', keyArgs] as const
}

export function getSuggestionsConfigurationQueryOptions(
  options: Parameters<typeof client.suggestions.configuration.get>[0],
) {
  return {
    queryKey: getSuggestionsConfigurationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.suggestions.configuration.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.suggestions.configuration.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.suggestions.configuration.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSuggestionsConfigurationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.suggestions.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSuggestionsConfigurationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.suggestions.configuration.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSuggestionsConfigurationAutoapprovalToggleQueryOptions(
  options: Parameters<typeof client.suggestions.configuration.autoapproval.toggle.get>[0],
) {
  return {
    queryKey: getSuggestionsConfigurationAutoapprovalToggleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.suggestions.configuration.autoapproval.toggle.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.suggestions.configuration.autoapproval.toggle.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSuggestionsConfigurationAutoapprovalToggleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getSuggestionsConfigurationAutoapprovalToggleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.suggestions.configuration.autoapproval.toggle.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
>(
  params: MaybeRefOrGetter<
    Parameters<typeof client.suggestions.configuration.autoapproval.toggle.seller>[0]
  >,
) {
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
        .seller(toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.suggestions.configuration.autoapproval.toggle.seller>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.suggestions.configuration.autoapproval.toggle.seller
                >['put']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions.configuration.seller>[0]>,
  options: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'suggestions',
    '/suggestions/configuration/seller/{sellerId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSuggestionsConfigurationSellerSellerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions.configuration.seller>[0]>,
  options: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['get']>[0],
) {
  return {
    queryKey: computed(() => getSuggestionsConfigurationSellerSellerIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.suggestions.configuration
        .seller(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions.configuration.seller>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSuggestionsConfigurationSellerSellerIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSuggestionsConfigurationSellerSellerIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.suggestions.configuration
          .seller(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.suggestions.configuration.seller>[0]>) {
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
        .seller(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions.configuration.seller>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.suggestions.configuration.seller>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.suggestions.configuration.seller>['put']>[0]
            options: Parameters<
              ReturnType<typeof client.suggestions.configuration.seller>['put']
            >[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.suggestions.matches.action>[0]>) {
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
      const { data, error } = await client.suggestions.matches
        .action(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions.matches.action>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suggestions>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'suggestions',
    '/suggestions/{sellerId}/{sellerSkuId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSuggestionsSellerIdSellerSkuIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suggestions>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['get']>[0],
) {
  return {
    queryKey: computed(() => getSuggestionsSellerIdSellerSkuIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .suggestions(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suggestions>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSuggestionsSellerIdSellerSkuIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSuggestionsSellerIdSellerSkuIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .suggestions(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suggestions>>[0]>,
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
      const { data, error } = await client
        .suggestions(toValue(params))(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suggestions>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suggestions>>[0]>,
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
      const { data, error } = await client
        .suggestions(toValue(params))(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suggestions>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suggestions>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'suggestions',
    '/suggestions/{sellerId}/{sellerskuid}/versions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSuggestionsSellerIdSellerskuidVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suggestions>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getSuggestionsSellerIdSellerskuidVersionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .suggestions(toValue(params))(toValue(params2))
        .versions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suggestions>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSuggestionsSellerIdSellerskuidVersionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSuggestionsSellerIdSellerskuidVersionsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .suggestions(toValue(params))(toValue(params2))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSuggestionsSellerIdSellerskuidVersionsVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suggestions>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'suggestions',
    '/suggestions/{sellerId}/{sellerskuid}/versions/{version}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getSuggestionsSellerIdSellerskuidVersionsVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suggestions>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSuggestionsSellerIdSellerskuidVersionsVersionQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .suggestions(toValue(params))(toValue(params2))
        .versions(toValue(params3))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suggestions>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSuggestionsSellerIdSellerskuidVersionsVersionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSuggestionsSellerIdSellerskuidVersionsVersionQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .suggestions(toValue(params))(toValue(params2))
          .versions(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suggestions>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
    >[0]
  >,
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
        .suggestions(toValue(params))(toValue(params2))
        .versions(toValue(params3))
        .matches(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.suggestions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suggestions>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.suggestions>>['versions']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.suggestions>>['versions']>['matches']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.suggestions>>['versions']
                  >['matches']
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
        { mutationFn?: unknown }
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
