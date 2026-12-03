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

export function getWhatsappKey() {
  return ['whatsapp'] as const
}

export function getVersionKey() {
  return ['{Version}'] as const
}

export function getVersionApplicationIDConnectedClientBusinessesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Application-ID}/connected_client_businesses',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionApplicationIDConnectedClientBusinessesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionApplicationIDConnectedClientBusinessesQueryKey>
  >({
    queryKey: getVersionApplicationIDConnectedClientBusinessesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).connected_client_businesses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionApplicationIDConnectedClientBusinesses<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionApplicationIDConnectedClientBusinessesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionApplicationIDConnectedClientBusinessesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionApplicationIDConnectedClientBusinesses<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionApplicationIDConnectedClientBusinessesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionApplicationIDConnectedClientBusinessesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionApplicationIDWhatsappBusinessSolutionMutationKey() {
  return ['{Version}', '/{Version}/{Application-ID}/whatsapp_business_solution', 'POST'] as const
}

export function getPostVersionApplicationIDWhatsappBusinessSolutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['whatsapp_business_solution']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['whatsapp_business_solution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionApplicationIDWhatsappBusinessSolutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).whatsapp_business_solution.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionApplicationIDWhatsappBusinessSolution<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solution']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>>['whatsapp_business_solution']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>>['whatsapp_business_solution']['post']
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
  const mutationDefaults = getPostVersionApplicationIDWhatsappBusinessSolutionMutationOptions<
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

export function getVersionApplicationIDWhatsappBusinessSolutionsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Application-ID}/whatsapp_business_solutions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionApplicationIDWhatsappBusinessSolutionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionApplicationIDWhatsappBusinessSolutionsQueryKey>
  >({
    queryKey: getVersionApplicationIDWhatsappBusinessSolutionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).whatsapp_business_solutions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionApplicationIDWhatsappBusinessSolutions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionApplicationIDWhatsappBusinessSolutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionApplicationIDWhatsappBusinessSolutionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionApplicationIDWhatsappBusinessSolutions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionApplicationIDWhatsappBusinessSolutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionApplicationIDWhatsappBusinessSolutionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionBusinessIDAddPhoneNumbersMutationKey() {
  return ['{Version}', '/{Version}/{Business-ID}/add_phone_numbers', 'POST'] as const
}

export function getPostVersionBusinessIDAddPhoneNumbersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['add_phone_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['add_phone_numbers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['add_phone_numbers']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['add_phone_numbers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionBusinessIDAddPhoneNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).add_phone_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionBusinessIDAddPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['add_phone_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['add_phone_numbers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['add_phone_numbers']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['add_phone_numbers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionBusinessIDAddPhoneNumbersMutationOptions<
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

export function getVersionBusinessIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Business-ID}', params, params2, keyArgs] as const
}

export function getVersionBusinessIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionBusinessIDQueryKey>
  >({
    queryKey: getVersionBusinessIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionBusinessID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionBusinessIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionBusinessIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionBusinessID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionBusinessIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionBusinessIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVersionBusinessIDPreverifiedNumbersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Business-ID}/preverified_numbers',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionBusinessIDPreverifiedNumbersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionBusinessIDPreverifiedNumbersQueryKey>
  >({
    queryKey: getVersionBusinessIDPreverifiedNumbersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).preverified_numbers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionBusinessIDPreverifiedNumbers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionBusinessIDPreverifiedNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionBusinessIDPreverifiedNumbersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionBusinessIDPreverifiedNumbers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionBusinessIDPreverifiedNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionBusinessIDPreverifiedNumbersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVersionBusinessIDClientWhatsappBusinessAccountsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Business-ID}/client_whatsapp_business_accounts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionBusinessIDClientWhatsappBusinessAccountsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionBusinessIDClientWhatsappBusinessAccountsQueryKey>
  >({
    queryKey: getVersionBusinessIDClientWhatsappBusinessAccountsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).client_whatsapp_business_accounts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionBusinessIDClientWhatsappBusinessAccounts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionBusinessIDClientWhatsappBusinessAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionBusinessIDClientWhatsappBusinessAccountsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionBusinessIDClientWhatsappBusinessAccounts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionBusinessIDClientWhatsappBusinessAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionBusinessIDClientWhatsappBusinessAccountsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionBusinessIDOnboardPartnersToMmLiteMutationKey() {
  return ['{Version}', '/{Version}/{Business-ID}/onboard_partners_to_mm_lite', 'POST'] as const
}

export function getPostVersionBusinessIDOnboardPartnersToMmLiteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['onboard_partners_to_mm_lite']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['onboard_partners_to_mm_lite']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>>['onboard_partners_to_mm_lite']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['onboard_partners_to_mm_lite']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionBusinessIDOnboardPartnersToMmLiteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).onboard_partners_to_mm_lite.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionBusinessIDOnboardPartnersToMmLite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['onboard_partners_to_mm_lite']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['onboard_partners_to_mm_lite']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client>>['onboard_partners_to_mm_lite']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>>['onboard_partners_to_mm_lite']['post']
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
  const mutationDefaults = getPostVersionBusinessIDOnboardPartnersToMmLiteMutationOptions<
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

export function getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Business-ID}/owned_whatsapp_business_accounts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryKey>
  >({
    queryKey: getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).owned_whatsapp_business_accounts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionBusinessIDOwnedWhatsappBusinessAccounts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionBusinessIDOwnedWhatsappBusinessAccounts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionBusinessIDSharePreverifiedNumbersMutationKey() {
  return ['{Version}', '/{Version}/{Business-ID}/share_preverified_numbers', 'POST'] as const
}

export function getPostVersionBusinessIDSharePreverifiedNumbersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['share_preverified_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['share_preverified_numbers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['share_preverified_numbers']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['share_preverified_numbers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionBusinessIDSharePreverifiedNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).share_preverified_numbers.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionBusinessIDSharePreverifiedNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['share_preverified_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['share_preverified_numbers']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>>['share_preverified_numbers']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>>['share_preverified_numbers']['post']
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
  const mutationDefaults = getPostVersionBusinessIDSharePreverifiedNumbersMutationOptions<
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

export function getVersionPhoneNumberIDBlockUsersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/block_users', params, params2] as const
}

export function getVersionPhoneNumberIDBlockUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDBlockUsersQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDBlockUsersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).block_users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionPhoneNumberIDBlockUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDBlockUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionPhoneNumberIDBlockUsersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionPhoneNumberIDBlockUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDBlockUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionPhoneNumberIDBlockUsersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionPhoneNumberIDBlockUsersMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/block_users', 'POST'] as const
}

export function getPostVersionPhoneNumberIDBlockUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDBlockUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).block_users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDBlockUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDBlockUsersMutationOptions<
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

export function getDeleteVersionPhoneNumberIDBlockUsersMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/block_users', 'DELETE'] as const
}

export function getDeleteVersionPhoneNumberIDBlockUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionPhoneNumberIDBlockUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).block_users.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionPhoneNumberIDBlockUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionPhoneNumberIDBlockUsersMutationOptions<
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

export function getVersionPhoneNumberIDCallPermissionsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/call_permissions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDCallPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDCallPermissionsQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDCallPermissionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).call_permissions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionPhoneNumberIDCallPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDCallPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionPhoneNumberIDCallPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionPhoneNumberIDCallPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDCallPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionPhoneNumberIDCallPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionPhoneNumberIDCallsMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/calls', 'POST'] as const
}

export function getPostVersionPhoneNumberIDCallsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['calls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['calls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['calls']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['calls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDCallsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).calls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDCalls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['calls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['calls']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['calls']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['calls']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDCallsMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionPhoneNumberIDGroupsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Phone-Number-ID}/groups', params, params2, keyArgs] as const
}

export function getVersionPhoneNumberIDGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDGroupsQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDGroupsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).groups.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionPhoneNumberIDGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionPhoneNumberIDGroupsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionPhoneNumberIDGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionPhoneNumberIDGroupsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionPhoneNumberIDGroupsMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/groups', 'POST'] as const
}

export function getPostVersionPhoneNumberIDGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['groups']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['groups']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDGroupsMutationOptions<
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

export function getPostVersionPhoneNumberIDMarketingMessagesMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/marketing_messages', 'POST'] as const
}

export function getPostVersionPhoneNumberIDMarketingMessagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['marketing_messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['marketing_messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['marketing_messages']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['marketing_messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDMarketingMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).marketing_messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDMarketingMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['marketing_messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['marketing_messages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['marketing_messages']['post']>[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>>['marketing_messages']['post']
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
  const mutationDefaults = getPostVersionPhoneNumberIDMarketingMessagesMutationOptions<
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

export function getPostVersionPhoneNumberIDMediaMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/media', 'POST'] as const
}

export function getPostVersionPhoneNumberIDMediaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['media']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['media']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['media']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).media.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDMedia<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['media']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['media']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['media']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDMediaMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostVersionPhoneNumberIDMessagesMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/messages', 'POST'] as const
}

export function getPostVersionPhoneNumberIDMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['messages']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['messages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['messages']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['messages']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDMessagesMutationOptions<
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

export function getVersionPhoneNumberIDMessageQrdlsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/message_qrdls',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDMessageQrdlsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDMessageQrdlsQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDMessageQrdlsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).message_qrdls.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionPhoneNumberIDMessageQrdls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDMessageQrdlsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionPhoneNumberIDMessageQrdlsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionPhoneNumberIDMessageQrdls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDMessageQrdlsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionPhoneNumberIDMessageQrdlsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionPhoneNumberIDMessageQrdlsMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/message_qrdls', 'POST'] as const
}

export function getPostVersionPhoneNumberIDMessageQrdlsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDMessageQrdlsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).message_qrdls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDMessageQrdls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDMessageQrdlsMutationOptions<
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

export function getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']>[0],
  options: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/message_qrdls/{QR-Code-ID}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']>[0],
  options: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)
        .message_qrdls(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVersionPhoneNumberIDMessageQrdlsQRCodeID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryOptions<TData, TError>(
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

export function useSuspenseVersionPhoneNumberIDMessageQrdlsQRCodeID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryOptions<TData, TError>(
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

export function getDeleteVersionPhoneNumberIDMessageQrdlsQRCodeIDMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/message_qrdls/{QR-Code-ID}', 'DELETE'] as const
}

export function getDeleteVersionPhoneNumberIDMessageQrdlsQRCodeIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionPhoneNumberIDMessageQrdlsQRCodeIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2)
        .message_qrdls(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionPhoneNumberIDMessageQrdlsQRCodeID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['delete']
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
  const mutationDefaults = getDeleteVersionPhoneNumberIDMessageQrdlsQRCodeIDMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVersionPhoneNumberIDMessagesEncryptedMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/messages_encrypted', 'POST'] as const
}

export function getPostVersionPhoneNumberIDMessagesEncryptedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['messages_encrypted']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['messages_encrypted']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['messages_encrypted']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['messages_encrypted']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDMessagesEncryptedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).messages_encrypted.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDMessagesEncrypted<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['messages_encrypted']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['messages_encrypted']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['messages_encrypted']['post']>[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>>['messages_encrypted']['post']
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
  const mutationDefaults = getPostVersionPhoneNumberIDMessagesEncryptedMutationOptions<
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

export function getVersionPhoneNumberIDOfficialBusinessAccountQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/official_business_account',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDOfficialBusinessAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDOfficialBusinessAccountQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDOfficialBusinessAccountQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).official_business_account.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionPhoneNumberIDOfficialBusinessAccount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDOfficialBusinessAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['official_business_account']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionPhoneNumberIDOfficialBusinessAccountQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionPhoneNumberIDOfficialBusinessAccount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDOfficialBusinessAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['official_business_account']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionPhoneNumberIDOfficialBusinessAccountQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionPhoneNumberIDOfficialBusinessAccountMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/official_business_account', 'POST'] as const
}

export function getPostVersionPhoneNumberIDOfficialBusinessAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['official_business_account']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['official_business_account']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDOfficialBusinessAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).official_business_account.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDOfficialBusinessAccount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>>['official_business_account']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>>['official_business_account']['post']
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
  const mutationDefaults = getPostVersionPhoneNumberIDOfficialBusinessAccountMutationOptions<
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

export function getVersionPhoneNumberIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Phone-Number-ID}', params, params2, keyArgs] as const
}

export function getVersionPhoneNumberIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionPhoneNumberID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionPhoneNumberIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionPhoneNumberID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionPhoneNumberIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionPhoneNumberIDMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}', 'POST'] as const
}

export function getPostVersionPhoneNumberIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostVersionPhoneNumberIDDeregisterMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/deregister', 'POST'] as const
}

export function getPostVersionPhoneNumberIDDeregisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deregister']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deregister']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['deregister']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['deregister']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDDeregisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).deregister.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDDeregister<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deregister']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deregister']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>>['deregister']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['deregister']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDDeregisterMutationOptions<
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

export function getVersionPhoneNumberIDMessageHistoryQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['message_history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/message_history',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDMessageHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['message_history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDMessageHistoryQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDMessageHistoryQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).message_history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionPhoneNumberIDMessageHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDMessageHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['message_history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionPhoneNumberIDMessageHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionPhoneNumberIDMessageHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDMessageHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['message_history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionPhoneNumberIDMessageHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionPhoneNumberIDRegisterMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/register', 'POST'] as const
}

export function getPostVersionPhoneNumberIDRegisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['register']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['register']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['register']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDRegister<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['register']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['register']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['register']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDRegisterMutationOptions<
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

export function getPostVersionPhoneNumberIDRequestCodeMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/request_code', 'POST'] as const
}

export function getPostVersionPhoneNumberIDRequestCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['request_code']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['request_code']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDRequestCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).request_code.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDRequestCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['request_code']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['request_code']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDRequestCodeMutationOptions<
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

export function getVersionPhoneNumberIDSettingsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Phone-Number-ID}/settings', params, params2, keyArgs] as const
}

export function getVersionPhoneNumberIDSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDSettingsQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDSettingsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionPhoneNumberIDSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionPhoneNumberIDSettingsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionPhoneNumberIDSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionPhoneNumberIDSettingsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionPhoneNumberIDSettingsMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/settings', 'POST'] as const
}

export function getPostVersionPhoneNumberIDSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['settings']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['settings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['settings']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['settings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDSettingsMutationOptions<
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

export function getPostVersionPhoneNumberIDVerifyCodeMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/verify_code', 'POST'] as const
}

export function getPostVersionPhoneNumberIDVerifyCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['verify_code']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['verify_code']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDVerifyCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).verify_code.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDVerifyCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['verify_code']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['verify_code']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDVerifyCodeMutationOptions<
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

export function getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/whatsapp_business_encryption',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).whatsapp_business_encryption.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionPhoneNumberIDWhatsappBusinessEncryption<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionPhoneNumberIDWhatsappBusinessEncryption<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionPhoneNumberIDWhatsappBusinessEncryptionMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/whatsapp_business_encryption', 'POST'] as const
}

export function getPostVersionPhoneNumberIDWhatsappBusinessEncryptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDWhatsappBusinessEncryptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).whatsapp_business_encryption.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDWhatsappBusinessEncryption<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['post']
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
  const mutationDefaults = getPostVersionPhoneNumberIDWhatsappBusinessEncryptionMutationOptions<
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

export function getVersionPhoneNumberIDWhatsappBusinessProfileQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/whatsapp_business_profile',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDWhatsappBusinessProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDWhatsappBusinessProfileQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDWhatsappBusinessProfileQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).whatsapp_business_profile.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionPhoneNumberIDWhatsappBusinessProfile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDWhatsappBusinessProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionPhoneNumberIDWhatsappBusinessProfileQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionPhoneNumberIDWhatsappBusinessProfile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDWhatsappBusinessProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionPhoneNumberIDWhatsappBusinessProfileQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionPhoneNumberIDWhatsappBusinessProfileMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/whatsapp_business_profile', 'POST'] as const
}

export function getPostVersionPhoneNumberIDWhatsappBusinessProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDWhatsappBusinessProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).whatsapp_business_profile.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDWhatsappBusinessProfile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['post']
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
  const mutationDefaults = getPostVersionPhoneNumberIDWhatsappBusinessProfileMutationOptions<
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

export function getVersionPhoneNumberIDWhatsappCommerceSettingsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/whatsapp_commerce_settings',
    params,
    params2,
  ] as const
}

export function getVersionPhoneNumberIDWhatsappCommerceSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDWhatsappCommerceSettingsQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDWhatsappCommerceSettingsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).whatsapp_commerce_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionPhoneNumberIDWhatsappCommerceSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDWhatsappCommerceSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVersionPhoneNumberIDWhatsappCommerceSettingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionPhoneNumberIDWhatsappCommerceSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDWhatsappCommerceSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVersionPhoneNumberIDWhatsappCommerceSettingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionPhoneNumberIDWhatsappCommerceSettingsMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/whatsapp_commerce_settings', 'POST'] as const
}

export function getPostVersionPhoneNumberIDWhatsappCommerceSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDWhatsappCommerceSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).whatsapp_commerce_settings.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDWhatsappCommerceSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['post']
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
  const mutationDefaults = getPostVersionPhoneNumberIDWhatsappCommerceSettingsMutationOptions<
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

export function getVersionPhoneNumberIDBusinessComplianceInfoQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/business_compliance_info',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDBusinessComplianceInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDBusinessComplianceInfoQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDBusinessComplianceInfoQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).business_compliance_info.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionPhoneNumberIDBusinessComplianceInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDBusinessComplianceInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionPhoneNumberIDBusinessComplianceInfoQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionPhoneNumberIDBusinessComplianceInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPhoneNumberIDBusinessComplianceInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionPhoneNumberIDBusinessComplianceInfoQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionPhoneNumberIDBusinessComplianceInfoMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/business_compliance_info', 'POST'] as const
}

export function getPostVersionPhoneNumberIDBusinessComplianceInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['business_compliance_info']['post']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['business_compliance_info']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDBusinessComplianceInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).business_compliance_info.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDBusinessComplianceInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>>['business_compliance_info']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>>['business_compliance_info']['post']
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
  const mutationDefaults = getPostVersionPhoneNumberIDBusinessComplianceInfoMutationOptions<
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

export function getPostVersionGroupIdInviteLinkMutationKey() {
  return ['{Version}', '/{Version}/{group_id}/invite_link', 'POST'] as const
}

export function getPostVersionGroupIdInviteLinkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['invite_link']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['invite_link']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionGroupIdInviteLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).invite_link.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionGroupIdInviteLink<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['invite_link']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['invite_link']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionGroupIdInviteLinkMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeleteVersionGroupIdInviteLinkMutationKey() {
  return ['{Version}', '/{Version}/{group_id}/invite_link', 'DELETE'] as const
}

export function getDeleteVersionGroupIdInviteLinkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['invite_link']['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['invite_link']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionGroupIdInviteLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).invite_link.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionGroupIdInviteLink<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['invite_link']['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['invite_link']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionGroupIdInviteLinkMutationOptions<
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

export function getVersionGroupIdJoinRequestsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{Version}', '/{Version}/{group_id}/join_requests', params, params2] as const
}

export function getVersionGroupIdJoinRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionGroupIdJoinRequestsQueryKey>
  >({
    queryKey: getVersionGroupIdJoinRequestsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).join_requests.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionGroupIdJoinRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionGroupIdJoinRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionGroupIdJoinRequestsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionGroupIdJoinRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionGroupIdJoinRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionGroupIdJoinRequestsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionGroupIdJoinRequestsMutationKey() {
  return ['{Version}', '/{Version}/{group_id}/join_requests', 'POST'] as const
}

export function getPostVersionGroupIdJoinRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionGroupIdJoinRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).join_requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionGroupIdJoinRequests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionGroupIdJoinRequestsMutationOptions<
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

export function getDeleteVersionGroupIdJoinRequestsMutationKey() {
  return ['{Version}', '/{Version}/{group_id}/join_requests', 'DELETE'] as const
}

export function getDeleteVersionGroupIdJoinRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionGroupIdJoinRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).join_requests.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionGroupIdJoinRequests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionGroupIdJoinRequestsMutationOptions<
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

export function getPostVersionGroupIdParticipantsMutationKey() {
  return ['{Version}', '/{Version}/{group_id}/participants', 'POST'] as const
}

export function getPostVersionGroupIdParticipantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['participants']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['participants']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionGroupIdParticipantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).participants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionGroupIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['participants']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['participants']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionGroupIdParticipantsMutationOptions<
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

export function getDeleteVersionGroupIdParticipantsMutationKey() {
  return ['{Version}', '/{Version}/{group_id}/participants', 'DELETE'] as const
}

export function getDeleteVersionGroupIdParticipantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['participants']['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['participants']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionGroupIdParticipantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).participants.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionGroupIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['participants']['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['participants']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionGroupIdParticipantsMutationOptions<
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

export function getVersionGroupIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{group_id}', params, params2, keyArgs] as const
}

export function getVersionGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionGroupIdQueryKey>
  >({
    queryKey: getVersionGroupIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionGroupIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionGroupIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionGroupIdMutationKey() {
  return ['{Version}', '/{Version}/{group_id}', 'POST'] as const
}

export function getPostVersionGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionGroupIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeleteVersionGroupIdMutationKey() {
  return ['{Version}', '/{Version}/{group_id}', 'DELETE'] as const
}

export function getDeleteVersionGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionGroupIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionMediaIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Media-ID}', params, params2, keyArgs] as const
}

export function getVersionMediaIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionMediaIDQueryKey>
  >({
    queryKey: getVersionMediaIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionMediaID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionMediaIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionMediaIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionMediaID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionMediaIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionMediaIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteVersionMediaIDMutationKey() {
  return ['{Version}', '/{Version}/{Media-ID}', 'DELETE'] as const
}

export function getDeleteVersionMediaIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionMediaIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionMediaID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionMediaIDMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionMediaURLQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{Version}', '/{Version}/{Media-URL}', params, params2] as const
}

export function getVersionMediaURLQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionMediaURLQueryKey>
  >({
    queryKey: getVersionMediaURLQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionMediaURL<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionMediaURLQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVersionMediaURLQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionMediaURL<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionMediaURLQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVersionMediaURLQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVersionMessageHistoryIDEventsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Message-History-ID}/events', params, params2, keyArgs] as const
}

export function getVersionMessageHistoryIDEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionMessageHistoryIDEventsQueryKey>
  >({
    queryKey: getVersionMessageHistoryIDEventsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).events.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionMessageHistoryIDEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionMessageHistoryIDEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionMessageHistoryIDEventsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionMessageHistoryIDEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionMessageHistoryIDEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionMessageHistoryIDEventsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVersionMigrationIntentIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Migration-Intent-ID}', params, params2, keyArgs] as const
}

export function getVersionMigrationIntentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionMigrationIntentIDQueryKey>
  >({
    queryKey: getVersionMigrationIntentIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionMigrationIntentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionMigrationIntentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionMigrationIntentIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionMigrationIntentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionMigrationIntentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionMigrationIntentIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVersionPreVerifiedPhoneNumberIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Pre-Verified-Phone-Number-ID}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionPreVerifiedPhoneNumberIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPreVerifiedPhoneNumberIDQueryKey>
  >({
    queryKey: getVersionPreVerifiedPhoneNumberIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionPreVerifiedPhoneNumberID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPreVerifiedPhoneNumberIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionPreVerifiedPhoneNumberIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionPreVerifiedPhoneNumberID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPreVerifiedPhoneNumberIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionPreVerifiedPhoneNumberIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteVersionPreVerifiedPhoneNumberIDMutationKey() {
  return ['{Version}', '/{Version}/{Pre-Verified-Phone-Number-ID}', 'DELETE'] as const
}

export function getDeleteVersionPreVerifiedPhoneNumberIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionPreVerifiedPhoneNumberIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionPreVerifiedPhoneNumberID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionPreVerifiedPhoneNumberIDMutationOptions<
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

export function getVersionPreVerifiedPhoneNumberIDPartnersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['partners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Pre-Verified-Phone-Number-ID}/partners',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionPreVerifiedPhoneNumberIDPartnersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['partners']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPreVerifiedPhoneNumberIDPartnersQueryKey>
  >({
    queryKey: getVersionPreVerifiedPhoneNumberIDPartnersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).partners.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionPreVerifiedPhoneNumberIDPartners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPreVerifiedPhoneNumberIDPartnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['partners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionPreVerifiedPhoneNumberIDPartnersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionPreVerifiedPhoneNumberIDPartners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionPreVerifiedPhoneNumberIDPartnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['partners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionPreVerifiedPhoneNumberIDPartnersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionPreVerifiedPhoneNumberIDRequestCodeMutationKey() {
  return ['{Version}', '/{Version}/{Pre-Verified-Phone-Number-ID}/request_code', 'POST'] as const
}

export function getPostVersionPreVerifiedPhoneNumberIDRequestCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['request_code']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['request_code']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPreVerifiedPhoneNumberIDRequestCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).request_code.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPreVerifiedPhoneNumberIDRequestCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['request_code']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['request_code']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPreVerifiedPhoneNumberIDRequestCodeMutationOptions<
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

export function getPostVersionPreVerifiedPhoneNumberIDVerifyCodeMutationKey() {
  return ['{Version}', '/{Version}/{Pre-Verified-Phone-Number-ID}/verify_code', 'POST'] as const
}

export function getPostVersionPreVerifiedPhoneNumberIDVerifyCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['verify_code']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['verify_code']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPreVerifiedPhoneNumberIDVerifyCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).verify_code.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPreVerifiedPhoneNumberIDVerifyCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['verify_code']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['verify_code']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPreVerifiedPhoneNumberIDVerifyCodeMutationOptions<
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

export function getVersionSolutionIDAccessTokenQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['access_token']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Solution-ID}/access_token', params, params2, keyArgs] as const
}

export function getVersionSolutionIDAccessTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['access_token']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionSolutionIDAccessTokenQueryKey>
  >({
    queryKey: getVersionSolutionIDAccessTokenQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).access_token.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionSolutionIDAccessToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionSolutionIDAccessTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['access_token']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionSolutionIDAccessTokenQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionSolutionIDAccessToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionSolutionIDAccessTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['access_token']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionSolutionIDAccessTokenQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionSolutionIDAcceptDeactivationRequestMutationKey() {
  return ['{Version}', '/{Version}/{Solution-ID}/accept_deactivation_request', 'POST'] as const
}

export function getPostVersionSolutionIDAcceptDeactivationRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['accept_deactivation_request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['accept_deactivation_request']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['accept_deactivation_request']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['accept_deactivation_request']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionSolutionIDAcceptDeactivationRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).accept_deactivation_request.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionSolutionIDAcceptDeactivationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['accept_deactivation_request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['accept_deactivation_request']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>>['accept_deactivation_request']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>>['accept_deactivation_request']['post']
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
  const mutationDefaults = getPostVersionSolutionIDAcceptDeactivationRequestMutationOptions<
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

export function getPostVersionSolutionIDAcceptMutationKey() {
  return ['{Version}', '/{Version}/{Solution-ID}/accept', 'POST'] as const
}

export function getPostVersionSolutionIDAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['accept']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionSolutionIDAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionSolutionIDAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['accept']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['accept']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['accept']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionSolutionIDAcceptMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionSolutionIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Solution-ID}', params, params2, keyArgs] as const
}

export function getVersionSolutionIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionSolutionIDQueryKey>
  >({
    queryKey: getVersionSolutionIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionSolutionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionSolutionIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionSolutionIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionSolutionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionSolutionIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionSolutionIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionSolutionIDRejectDeactivationRequestMutationKey() {
  return ['{Version}', '/{Version}/{Solution-ID}/reject_deactivation_request', 'POST'] as const
}

export function getPostVersionSolutionIDRejectDeactivationRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['reject_deactivation_request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['reject_deactivation_request']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['reject_deactivation_request']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['reject_deactivation_request']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionSolutionIDRejectDeactivationRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).reject_deactivation_request.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionSolutionIDRejectDeactivationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['reject_deactivation_request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['reject_deactivation_request']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>>['reject_deactivation_request']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>>['reject_deactivation_request']['post']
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
  const mutationDefaults = getPostVersionSolutionIDRejectDeactivationRequestMutationOptions<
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

export function getPostVersionSolutionIDRejectMutationKey() {
  return ['{Version}', '/{Version}/{Solution-ID}/reject', 'POST'] as const
}

export function getPostVersionSolutionIDRejectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['reject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['reject']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['reject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionSolutionIDRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionSolutionIDReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['reject']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['reject']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['reject']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionSolutionIDRejectMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostVersionSolutionIDSendDeactivationRequestMutationKey() {
  return ['{Version}', '/{Version}/{Solution-ID}/send_deactivation_request', 'POST'] as const
}

export function getPostVersionSolutionIDSendDeactivationRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['send_deactivation_request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['send_deactivation_request']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['send_deactivation_request']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['send_deactivation_request']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionSolutionIDSendDeactivationRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).send_deactivation_request.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionSolutionIDSendDeactivationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['send_deactivation_request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['send_deactivation_request']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>>['send_deactivation_request']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>>['send_deactivation_request']['post']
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
  const mutationDefaults = getPostVersionSolutionIDSendDeactivationRequestMutationOptions<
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

export function getVersionUserIDAssignedWhatsappBusinessAccountsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{User-ID}/assigned_whatsapp_business_accounts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionUserIDAssignedWhatsappBusinessAccountsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionUserIDAssignedWhatsappBusinessAccountsQueryKey>
  >({
    queryKey: getVersionUserIDAssignedWhatsappBusinessAccountsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).assigned_whatsapp_business_accounts.get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useVersionUserIDAssignedWhatsappBusinessAccounts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionUserIDAssignedWhatsappBusinessAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionUserIDAssignedWhatsappBusinessAccountsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionUserIDAssignedWhatsappBusinessAccounts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionUserIDAssignedWhatsappBusinessAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionUserIDAssignedWhatsappBusinessAccountsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVersionWhatsAppAccountNumberIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WhatsApp-Account-Number-ID}', params, params2, keyArgs] as const
}

export function getVersionWhatsAppAccountNumberIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWhatsAppAccountNumberIDQueryKey>
  >({
    queryKey: getVersionWhatsAppAccountNumberIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionWhatsAppAccountNumberID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWhatsAppAccountNumberIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionWhatsAppAccountNumberIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionWhatsAppAccountNumberID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWhatsAppAccountNumberIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionWhatsAppAccountNumberIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVersionWhatsAppBusinessAccountIDAssignedUsersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{WhatsApp-Business-Account-ID}/assigned_users',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionWhatsAppBusinessAccountIDAssignedUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWhatsAppBusinessAccountIDAssignedUsersQueryKey>
  >({
    queryKey: getVersionWhatsAppBusinessAccountIDAssignedUsersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).assigned_users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionWhatsAppBusinessAccountIDAssignedUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWhatsAppBusinessAccountIDAssignedUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionWhatsAppBusinessAccountIDAssignedUsersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionWhatsAppBusinessAccountIDAssignedUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWhatsAppBusinessAccountIDAssignedUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionWhatsAppBusinessAccountIDAssignedUsersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionWhatsAppBusinessAccountIDAssignedUsersMutationKey() {
  return ['{Version}', '/{Version}/{WhatsApp-Business-Account-ID}/assigned_users', 'POST'] as const
}

export function getPostVersionWhatsAppBusinessAccountIDAssignedUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWhatsAppBusinessAccountIDAssignedUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).assigned_users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWhatsAppBusinessAccountIDAssignedUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWhatsAppBusinessAccountIDAssignedUsersMutationOptions<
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

export function getDeleteVersionWhatsAppBusinessAccountIDAssignedUsersMutationKey() {
  return [
    '{Version}',
    '/{Version}/{WhatsApp-Business-Account-ID}/assigned_users',
    'DELETE',
  ] as const
}

export function getDeleteVersionWhatsAppBusinessAccountIDAssignedUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionWhatsAppBusinessAccountIDAssignedUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).assigned_users.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionWhatsAppBusinessAccountIDAssignedUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionWhatsAppBusinessAccountIDAssignedUsersMutationOptions<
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

export function getPostVersionPhoneNumberIDConversationalAutomationMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/conversational_automation', 'POST'] as const
}

export function getPostVersionPhoneNumberIDConversationalAutomationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['conversational_automation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['conversational_automation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['conversational_automation']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['conversational_automation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDConversationalAutomationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).conversational_automation.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDConversationalAutomation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['conversational_automation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['conversational_automation']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>>['conversational_automation']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>>['conversational_automation']['post']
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
  const mutationDefaults = getPostVersionPhoneNumberIDConversationalAutomationMutationOptions<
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

export function getVersionBusinessIDExtendedcreditsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{Version}', '/{Version}/{Business-ID}/extendedcredits', params, params2] as const
}

export function getVersionBusinessIDExtendedcreditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionBusinessIDExtendedcreditsQueryKey>
  >({
    queryKey: getVersionBusinessIDExtendedcreditsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).extendedcredits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionBusinessIDExtendedcredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionBusinessIDExtendedcreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVersionBusinessIDExtendedcreditsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionBusinessIDExtendedcredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionBusinessIDExtendedcreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVersionBusinessIDExtendedcreditsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVersionWABAIDFlowsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{Version}', '/{Version}/{WABA-ID}/flows', params, params2] as const
}

export function getVersionWABAIDFlowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['flows']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABAIDFlowsQueryKey>
  >({
    queryKey: getVersionWABAIDFlowsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).flows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionWABAIDFlows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABAIDFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVersionWABAIDFlowsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionWABAIDFlows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABAIDFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVersionWABAIDFlowsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionWABAIDFlowsMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/flows', 'POST'] as const
}

export function getPostVersionWABAIDFlowsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['flows']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['flows']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDFlowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).flows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAIDFlows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['flows']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>>['flows']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWABAIDFlowsMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostVersionWABAIDMigrateFlowsMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/migrate_flows', 'POST'] as const
}

export function getPostVersionWABAIDMigrateFlowsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['migrate_flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['migrate_flows']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['migrate_flows']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['migrate_flows']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDMigrateFlowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).migrate_flows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAIDMigrateFlows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['migrate_flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['migrate_flows']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['migrate_flows']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>>['migrate_flows']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWABAIDMigrateFlowsMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionFlowIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Flow-ID}', params, params2, keyArgs] as const
}

export function getVersionFlowIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionFlowIDQueryKey>
  >({
    queryKey: getVersionFlowIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionFlowID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionFlowIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionFlowIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionFlowID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionFlowIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionFlowIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionFlowIDMutationKey() {
  return ['{Version}', '/{Version}/{Flow-ID}', 'POST'] as const
}

export function getPostVersionFlowIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionFlowIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionFlowID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionFlowIDMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeleteVersionFlowIDMutationKey() {
  return ['{Version}', '/{Version}/{Flow-ID}', 'DELETE'] as const
}

export function getDeleteVersionFlowIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionFlowIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionFlowID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionFlowIDMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionFlowIDAssetsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{Version}', '/{Version}/{Flow-ID}/assets', params, params2] as const
}

export function getVersionFlowIDAssetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['assets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionFlowIDAssetsQueryKey>
  >({
    queryKey: getVersionFlowIDAssetsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).assets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionFlowIDAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionFlowIDAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVersionFlowIDAssetsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionFlowIDAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionFlowIDAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVersionFlowIDAssetsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionFlowIDAssetsMutationKey() {
  return ['{Version}', '/{Version}/{Flow-ID}/assets', 'POST'] as const
}

export function getPostVersionFlowIDAssetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['assets']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['assets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionFlowIDAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionFlowIDAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['assets']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>>['assets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionFlowIDAssetsMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostVersionFlowIDPublishMutationKey() {
  return ['{Version}', '/{Version}/{Flow-ID}/publish', 'POST'] as const
}

export function getPostVersionFlowIDPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['publish']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionFlowIDPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionFlowIDPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['publish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>>['publish']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>>['publish']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionFlowIDPublishMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostVersionFlowIDDeprecateMutationKey() {
  return ['{Version}', '/{Version}/{Flow-ID}/deprecate', 'POST'] as const
}

export function getPostVersionFlowIDDeprecateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deprecate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deprecate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['deprecate']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['deprecate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionFlowIDDeprecateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).deprecate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionFlowIDDeprecate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deprecate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deprecate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>>['deprecate']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>>['deprecate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionFlowIDDeprecateMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionWABAIDInProgressOnbehalfRequestQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{WABA-ID}/in_progress_onbehalf_request',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionWABAIDInProgressOnbehalfRequestQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABAIDInProgressOnbehalfRequestQueryKey>
  >({
    queryKey: getVersionWABAIDInProgressOnbehalfRequestQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).in_progress_onbehalf_request.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionWABAIDInProgressOnbehalfRequest<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABAIDInProgressOnbehalfRequestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionWABAIDInProgressOnbehalfRequestQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionWABAIDInProgressOnbehalfRequest<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABAIDInProgressOnbehalfRequestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionWABAIDInProgressOnbehalfRequestQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVersionOBOMobilityIntentIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{OBO-Mobility-Intent-ID}', params, params2, keyArgs] as const
}

export function getVersionOBOMobilityIntentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionOBOMobilityIntentIDQueryKey>
  >({
    queryKey: getVersionOBOMobilityIntentIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionOBOMobilityIntentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionOBOMobilityIntentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionOBOMobilityIntentIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionOBOMobilityIntentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionOBOMobilityIntentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionOBOMobilityIntentIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionWABAIDOboMobilityIntentMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/obo_mobility_intent', 'POST'] as const
}

export function getPostVersionWABAIDOboMobilityIntentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['obo_mobility_intent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['obo_mobility_intent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['obo_mobility_intent']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['obo_mobility_intent']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDOboMobilityIntentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).obo_mobility_intent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAIDOboMobilityIntent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['obo_mobility_intent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['obo_mobility_intent']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['obo_mobility_intent']['post']>[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>>['obo_mobility_intent']['post']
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
  const mutationDefaults = getPostVersionWABAIDOboMobilityIntentMutationOptions<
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

export function getVersionWABAIDPhoneNumbersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WABA-ID}/phone_numbers', params, params2, keyArgs] as const
}

export function getVersionWABAIDPhoneNumbersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABAIDPhoneNumbersQueryKey>
  >({
    queryKey: getVersionWABAIDPhoneNumbersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).phone_numbers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionWABAIDPhoneNumbers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABAIDPhoneNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionWABAIDPhoneNumbersQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionWABAIDPhoneNumbers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABAIDPhoneNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionWABAIDPhoneNumbersQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionWABAIDPhoneNumbersMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/phone_numbers', 'POST'] as const
}

export function getPostVersionWABAIDPhoneNumbersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['phone_numbers']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['phone_numbers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDPhoneNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).phone_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAIDPhoneNumbers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['phone_numbers']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['phone_numbers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWABAIDPhoneNumbersMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionWABAIDSchedulesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['schedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WABA-ID}/schedules', params, params2, keyArgs] as const
}

export function getVersionWABAIDSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['schedules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABAIDSchedulesQueryKey>
  >({
    queryKey: getVersionWABAIDSchedulesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).schedules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionWABAIDSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABAIDSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['schedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionWABAIDSchedulesQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionWABAIDSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABAIDSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['schedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionWABAIDSchedulesQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionWABAIDSchedulesMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/schedules', 'POST'] as const
}

export function getPostVersionWABAIDSchedulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['schedules']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['schedules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAIDSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['schedules']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['schedules']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWABAIDSchedulesMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostVersionWABAIDSetOboMobilityIntentMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/set_obo_mobility_intent', 'POST'] as const
}

export function getPostVersionWABAIDSetOboMobilityIntentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['set_obo_mobility_intent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['set_obo_mobility_intent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['set_obo_mobility_intent']['post']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['set_obo_mobility_intent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDSetOboMobilityIntentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).set_obo_mobility_intent.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAIDSetOboMobilityIntent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['set_obo_mobility_intent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>>['set_obo_mobility_intent']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>>['set_obo_mobility_intent']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>>['set_obo_mobility_intent']['post']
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
  const mutationDefaults = getPostVersionWABAIDSetOboMobilityIntentMutationOptions<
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

export function getPostVersionWABAIDSetSolutionMigrationIntentMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/set_solution_migration_intent', 'POST'] as const
}

export function getPostVersionWABAIDSetSolutionMigrationIntentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['set_solution_migration_intent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['set_solution_migration_intent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['set_solution_migration_intent']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['set_solution_migration_intent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDSetSolutionMigrationIntentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).set_solution_migration_intent.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAIDSetSolutionMigrationIntent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['set_solution_migration_intent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>>['set_solution_migration_intent']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>>['set_solution_migration_intent']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>>['set_solution_migration_intent']['post']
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
  const mutationDefaults = getPostVersionWABAIDSetSolutionMigrationIntentMutationOptions<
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

export function getVersionWABAIDSolutionsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['solutions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WABA-ID}/solutions', params, params2, keyArgs] as const
}

export function getVersionWABAIDSolutionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['solutions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABAIDSolutionsQueryKey>
  >({
    queryKey: getVersionWABAIDSolutionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).solutions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionWABAIDSolutions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABAIDSolutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['solutions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionWABAIDSolutionsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionWABAIDSolutions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABAIDSolutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['solutions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionWABAIDSolutionsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVersionWABAIDSubscribedAppsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WABA-ID}/subscribed_apps', params, params2, keyArgs] as const
}

export function getVersionWABAIDSubscribedAppsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABAIDSubscribedAppsQueryKey>
  >({
    queryKey: getVersionWABAIDSubscribedAppsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).subscribed_apps.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionWABAIDSubscribedApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABAIDSubscribedAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionWABAIDSubscribedAppsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionWABAIDSubscribedApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABAIDSubscribedAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionWABAIDSubscribedAppsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionWABAIDSubscribedAppsMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/subscribed_apps', 'POST'] as const
}

export function getPostVersionWABAIDSubscribedAppsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDSubscribedAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).subscribed_apps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAIDSubscribedApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWABAIDSubscribedAppsMutationOptions<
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

export function getDeleteVersionWABAIDSubscribedAppsMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/subscribed_apps', 'DELETE'] as const
}

export function getDeleteVersionWABAIDSubscribedAppsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionWABAIDSubscribedAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).subscribed_apps.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionWABAIDSubscribedApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionWABAIDSubscribedAppsMutationOptions<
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

export function getVersionTEMPLATEIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{Version}', '/{Version}/{TEMPLATE_ID}', params, params2] as const
}

export function getVersionTEMPLATEIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionTEMPLATEIDQueryKey>
  >({
    queryKey: getVersionTEMPLATEIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionTEMPLATEID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionTEMPLATEIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVersionTEMPLATEIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionTEMPLATEID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionTEMPLATEIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVersionTEMPLATEIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionTEMPLATEIDMutationKey() {
  return ['{Version}', '/{Version}/{TEMPLATE_ID}', 'POST'] as const
}

export function getPostVersionTEMPLATEIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionTEMPLATEIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionTEMPLATEID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionTEMPLATEIDMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionWABAIDMessageTemplatesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WABA-ID}/message_templates', params, params2, keyArgs] as const
}

export function getVersionWABAIDMessageTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABAIDMessageTemplatesQueryKey>
  >({
    queryKey: getVersionWABAIDMessageTemplatesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).message_templates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionWABAIDMessageTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABAIDMessageTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionWABAIDMessageTemplatesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionWABAIDMessageTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABAIDMessageTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionWABAIDMessageTemplatesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionWABAIDMessageTemplatesMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/message_templates', 'POST'] as const
}

export function getPostVersionWABAIDMessageTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDMessageTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).message_templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAIDMessageTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>>['message_templates']['post']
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
  const mutationDefaults = getPostVersionWABAIDMessageTemplatesMutationOptions<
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

export function getDeleteVersionWABAIDMessageTemplatesMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/message_templates', 'DELETE'] as const
}

export function getDeleteVersionWABAIDMessageTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionWABAIDMessageTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).message_templates.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionWABAIDMessageTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['delete']>[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>>['message_templates']['delete']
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
  const mutationDefaults = getDeleteVersionWABAIDMessageTemplatesMutationOptions<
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

export function getVersionWABAIDActivitiesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WABA-ID}/activities', params, params2, keyArgs] as const
}

export function getVersionWABAIDActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['activities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABAIDActivitiesQueryKey>
  >({
    queryKey: getVersionWABAIDActivitiesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).activities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionWABAIDActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABAIDActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionWABAIDActivitiesQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionWABAIDActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABAIDActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionWABAIDActivitiesQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVersionWABAIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WABA-ID}', params, params2, keyArgs] as const
}

export function getVersionWABAIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABAIDQueryKey>
  >({
    queryKey: getVersionWABAIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionWABAID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABAIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionWABAIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionWABAID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABAIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionWABAIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionWABAIDMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}', 'POST'] as const
}

export function getPostVersionWABAIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWABAIDMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionWABABotIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WABA-Bot-ID}', params, params2, keyArgs] as const
}

export function getVersionWABABotIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABABotIDQueryKey>
  >({
    queryKey: getVersionWABABotIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionWABABotID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABABotIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionWABABotIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionWABABotID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWABABotIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionWABABotIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVersionWhatsAppBusinessProfileIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{WhatsApp-Business-Profile-ID}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionWhatsAppBusinessProfileIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWhatsAppBusinessProfileIDQueryKey>
  >({
    queryKey: getVersionWhatsAppBusinessProfileIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersionWhatsAppBusinessProfileID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWhatsAppBusinessProfileIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVersionWhatsAppBusinessProfileIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionWhatsAppBusinessProfileID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionWhatsAppBusinessProfileIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVersionWhatsAppBusinessProfileIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVersionWhatsAppBusinessProfileIDMutationKey() {
  return ['{Version}', '/{Version}/{WhatsApp-Business-Profile-ID}', 'POST'] as const
}

export function getPostVersionWhatsAppBusinessProfileIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWhatsAppBusinessProfileIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWhatsAppBusinessProfileID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWhatsAppBusinessProfileIDMutationOptions<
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

export function getPostWhatsappWebhooksMutationKey() {
  return ['whatsapp', '/whatsapp/webhooks', 'POST'] as const
}

export function getPostWhatsappWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.whatsapp.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.whatsapp.webhooks.post>[0]
      options?: Parameters<typeof client.whatsapp.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhatsappWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whatsapp.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhatsappWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.whatsapp.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.whatsapp.webhooks.post>[0]
          options?: Parameters<typeof client.whatsapp.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWhatsappWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
