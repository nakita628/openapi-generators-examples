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

export function getV1betaKey() {
  return ['v1beta'] as const
}

export function getV1betaAccountSummariesQueryKey(
  options?: Parameters<typeof client.v1beta.accountSummaries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/accountSummaries', keyArgs] as const
}

export function getV1betaAccountSummariesQueryOptions(
  options?: Parameters<typeof client.v1beta.accountSummaries.get>[0],
) {
  return {
    queryKey: getV1betaAccountSummariesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta.accountSummaries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaAccountSummaries<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta.accountSummaries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.accountSummaries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta.accountSummaries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1beta.accountSummaries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaAccountSummariesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta.accountSummaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1betaAccountSummariesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta.accountSummaries.get({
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

export function getV1betaAccountsQueryKey(
  options?: Parameters<typeof client.v1beta.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/accounts', keyArgs] as const
}

export function getV1betaAccountsQueryOptions(
  options?: Parameters<typeof client.v1beta.accounts.get>[0],
) {
  return {
    queryKey: getV1betaAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1beta.accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1beta.accounts.get>>, { error: null }>['data'],
          ReturnType<typeof getV1betaAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1betaAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta.accounts.get({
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

export function getPostV1betaAccountsProvisionAccountTicketMutationKey() {
  return ['v1beta', '/v1beta/accounts:provisionAccountTicket', 'POST'] as const
}

export function getPostV1betaAccountsProvisionAccountTicketMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta)['accounts:provisionAccountTicket']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta)['accounts:provisionAccountTicket']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1beta)['accounts:provisionAccountTicket']['post']>[0]
      options?: Parameters<(typeof client.v1beta)['accounts:provisionAccountTicket']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaAccountsProvisionAccountTicketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta['accounts:provisionAccountTicket'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaAccountsProvisionAccountTicket<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta)['accounts:provisionAccountTicket']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1beta)['accounts:provisionAccountTicket']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1beta)['accounts:provisionAccountTicket']['post']>[0]
            options?: Parameters<
              (typeof client.v1beta)['accounts:provisionAccountTicket']['post']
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
  const mutationDefaults = getPostV1betaAccountsProvisionAccountTicketMutationOptions<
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

export function getV1betaPropertiesQueryKey(
  options?: Parameters<typeof client.v1beta.properties.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/properties', keyArgs] as const
}

export function getV1betaPropertiesQueryOptions(
  options?: Parameters<typeof client.v1beta.properties.get>[0],
) {
  return {
    queryKey: getV1betaPropertiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta.properties.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaProperties<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta.properties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.properties.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta.properties.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1beta.properties.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaPropertiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta.properties.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1betaPropertiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta.properties.get({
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

export function getPostV1betaPropertiesMutationKey() {
  return ['v1beta', '/v1beta/properties', 'POST'] as const
}

export function getPostV1betaPropertiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.properties.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta.properties.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1beta.properties.post>[0]
      options?: Parameters<typeof client.v1beta.properties.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta.properties.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaProperties<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.properties.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta.properties.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1beta.properties.post>[0]
            options?: Parameters<typeof client.v1beta.properties.post>[1]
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
  const mutationDefaults = getPostV1betaPropertiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1betaNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
) {
  return ['v1beta', '/v1beta/{name}', toValue(params)] as const
}

export function getV1betaNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1betaNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1betaNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1betaNameMutationKey() {
  return ['v1beta', '/v1beta/{name}', 'DELETE'] as const
}

export function getDeleteV1betaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1betaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1betaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1beta>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['delete']>[1]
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
  const mutationDefaults = getDeleteV1betaNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1betaNameMutationKey() {
  return ['v1beta', '/v1beta/{name}', 'PATCH'] as const
}

export function getPatchV1betaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1betaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1betaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['patch']>[1]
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
  const mutationDefaults = getPatchV1betaNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1betaParentConversionEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['conversionEvents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/conversionEvents', toValue(params), keyArgs] as const
}

export function getV1betaParentConversionEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['conversionEvents']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1betaParentConversionEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .conversionEvents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaParentConversionEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaParentConversionEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['conversionEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1betaParentConversionEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta(toValue(params))
          .conversionEvents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1betaParentConversionEventsMutationKey() {
  return ['v1beta', '/v1beta/{parent}/conversionEvents', 'POST'] as const
}

export function getPostV1betaParentConversionEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['conversionEvents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['conversionEvents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentConversionEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .conversionEvents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentConversionEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['conversionEvents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['conversionEvents']['post']>[1]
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
  const mutationDefaults = getPostV1betaParentConversionEventsMutationOptions<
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

export function getV1betaParentCustomDimensionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['customDimensions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/customDimensions', toValue(params), keyArgs] as const
}

export function getV1betaParentCustomDimensionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['customDimensions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1betaParentCustomDimensionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .customDimensions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaParentCustomDimensions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaParentCustomDimensionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['customDimensions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1betaParentCustomDimensionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta(toValue(params))
          .customDimensions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1betaParentCustomDimensionsMutationKey() {
  return ['v1beta', '/v1beta/{parent}/customDimensions', 'POST'] as const
}

export function getPostV1betaParentCustomDimensionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['customDimensions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['customDimensions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentCustomDimensionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .customDimensions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentCustomDimensions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['customDimensions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['customDimensions']['post']>[1]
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
  const mutationDefaults = getPostV1betaParentCustomDimensionsMutationOptions<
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

export function getV1betaParentCustomMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['customMetrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/customMetrics', toValue(params), keyArgs] as const
}

export function getV1betaParentCustomMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['customMetrics']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1betaParentCustomMetricsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .customMetrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaParentCustomMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaParentCustomMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['customMetrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1betaParentCustomMetricsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta(toValue(params))
          .customMetrics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1betaParentCustomMetricsMutationKey() {
  return ['v1beta', '/v1beta/{parent}/customMetrics', 'POST'] as const
}

export function getPostV1betaParentCustomMetricsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['customMetrics']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['customMetrics']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentCustomMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(toValue(params)).customMetrics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentCustomMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['customMetrics']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['customMetrics']['post']>[1]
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
  const mutationDefaults = getPostV1betaParentCustomMetricsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1betaParentDataStreamsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['dataStreams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/dataStreams', toValue(params), keyArgs] as const
}

export function getV1betaParentDataStreamsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['dataStreams']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1betaParentDataStreamsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .dataStreams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaParentDataStreams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaParentDataStreamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['dataStreams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1betaParentDataStreamsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta(toValue(params))
          .dataStreams.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1betaParentDataStreamsMutationKey() {
  return ['v1beta', '/v1beta/{parent}/dataStreams', 'POST'] as const
}

export function getPostV1betaParentDataStreamsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['dataStreams']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['dataStreams']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentDataStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(toValue(params)).dataStreams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentDataStreams<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['dataStreams']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['dataStreams']['post']>[1]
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
  const mutationDefaults = getPostV1betaParentDataStreamsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1betaParentFirebaseLinksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/firebaseLinks', toValue(params), keyArgs] as const
}

export function getV1betaParentFirebaseLinksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1betaParentFirebaseLinksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .firebaseLinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaParentFirebaseLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaParentFirebaseLinksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1betaParentFirebaseLinksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta(toValue(params))
          .firebaseLinks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1betaParentFirebaseLinksMutationKey() {
  return ['v1beta', '/v1beta/{parent}/firebaseLinks', 'POST'] as const
}

export function getPostV1betaParentFirebaseLinksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['firebaseLinks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['firebaseLinks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentFirebaseLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(toValue(params)).firebaseLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentFirebaseLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['firebaseLinks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['firebaseLinks']['post']>[1]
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
  const mutationDefaults = getPostV1betaParentFirebaseLinksMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1betaParentGoogleAdsLinksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/googleAdsLinks', toValue(params), keyArgs] as const
}

export function getV1betaParentGoogleAdsLinksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1betaParentGoogleAdsLinksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .googleAdsLinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaParentGoogleAdsLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaParentGoogleAdsLinksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1betaParentGoogleAdsLinksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta(toValue(params))
          .googleAdsLinks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1betaParentGoogleAdsLinksMutationKey() {
  return ['v1beta', '/v1beta/{parent}/googleAdsLinks', 'POST'] as const
}

export function getPostV1betaParentGoogleAdsLinksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['googleAdsLinks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['googleAdsLinks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentGoogleAdsLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .googleAdsLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentGoogleAdsLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['googleAdsLinks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['googleAdsLinks']['post']>[1]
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
  const mutationDefaults = getPostV1betaParentGoogleAdsLinksMutationOptions<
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

export function getV1betaParentMeasurementProtocolSecretsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta',
    '/v1beta/{parent}/measurementProtocolSecrets',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1betaParentMeasurementProtocolSecretsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1betaParentMeasurementProtocolSecretsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .measurementProtocolSecrets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaParentMeasurementProtocolSecrets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaParentMeasurementProtocolSecretsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1betaParentMeasurementProtocolSecretsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta(toValue(params))
          .measurementProtocolSecrets.get({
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

export function getPostV1betaParentMeasurementProtocolSecretsMutationKey() {
  return ['v1beta', '/v1beta/{parent}/measurementProtocolSecrets', 'POST'] as const
}

export function getPostV1betaParentMeasurementProtocolSecretsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentMeasurementProtocolSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .measurementProtocolSecrets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentMeasurementProtocolSecrets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['post']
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
  const mutationDefaults = getPostV1betaParentMeasurementProtocolSecretsMutationOptions<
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
