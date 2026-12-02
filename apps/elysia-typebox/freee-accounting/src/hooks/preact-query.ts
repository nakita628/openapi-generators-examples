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

export function getApiKey() {
  return ['api'] as const
}

export function getApi1PartnersQueryKey(
  options: Parameters<(typeof client.api)['1']['partners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/partners', keyArgs] as const
}

export function getApi1PartnersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['partners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['partners']['get']>>['error'], null>,
>(options: Parameters<(typeof client.api)['1']['partners']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['partners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1PartnersQueryKey>
  >({
    queryKey: getApi1PartnersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].partners.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1Partners<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['partners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['partners']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['partners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1PartnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['partners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1PartnersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1Partners<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['partners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['partners']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['partners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1PartnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['partners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1PartnersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApi1PartnersMutationKey() {
  return ['api', '/api/1/partners', 'POST'] as const
}

export function getPostApi1PartnersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['partners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['partners']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['partners']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['partners']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1PartnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].partners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1Partners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['partners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['partners']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['partners']['post']>[0]
          options?: Parameters<(typeof client.api)['1']['partners']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1PartnersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1PartnersIdQueryKey(
  params: Parameters<(typeof client.api)['1']['partners']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['partners']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/partners/{id}', params, keyArgs] as const
}

export function getApi1PartnersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['partners']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['partners']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1PartnersIdQueryKey>
  >({
    queryKey: getApi1PartnersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .partners(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1PartnersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['partners']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1PartnersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['partners']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1PartnersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1PartnersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['partners']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1PartnersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['partners']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1PartnersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApi1PartnersIdMutationKey() {
  return ['api', '/api/1/partners/{id}', 'PUT'] as const
}

export function getPutApi1PartnersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['partners']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['partners']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['partners']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1PartnersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].partners(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1PartnersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['partners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['partners']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['1']['partners']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1PartnersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApi1PartnersIdMutationKey() {
  return ['api', '/api/1/partners/{id}', 'DELETE'] as const
}

export function getDeleteApi1PartnersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['partners']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['1']['partners']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.api)['1']['partners']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1PartnersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].partners(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1PartnersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['partners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['1']['partners']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.api)['1']['partners']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApi1PartnersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApi1PartnersCodeCodeMutationKey() {
  return ['api', '/api/1/partners/code/{code}', 'PUT'] as const
}

export function getPutApi1PartnersCodeCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']['code']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['partners']['code']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']['code']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['partners']['code']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['partners']['code']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1PartnersCodeCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].partners.code(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1PartnersCodeCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']['code']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['partners']['code']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']['code']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['partners']['code']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['1']['partners']['code']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1PartnersCodeCodeMutationOptions<TError, TOnMutateResult>(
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

export function getPutApi1PartnersUpsertByCodeMutationKey() {
  return ['api', '/api/1/partners/upsert_by_code', 'PUT'] as const
}

export function getPutApi1PartnersUpsertByCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['partners']['upsert_by_code']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['partners']['upsert_by_code']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['partners']['upsert_by_code']['put']>[0]
      options?: Parameters<(typeof client.api)['1']['partners']['upsert_by_code']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1PartnersUpsertByCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].partners.upsert_by_code.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1PartnersUpsertByCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['partners']['upsert_by_code']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['partners']['upsert_by_code']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['partners']['upsert_by_code']['put']>[0]
          options?: Parameters<(typeof client.api)['1']['partners']['upsert_by_code']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1PartnersUpsertByCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1FormsSelectablesQueryKey(
  options: Parameters<(typeof client.api)['1']['forms']['selectables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/forms/selectables', keyArgs] as const
}

export function getApi1FormsSelectablesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['forms']['selectables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['forms']['selectables']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['forms']['selectables']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['forms']['selectables']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1FormsSelectablesQueryKey>
  >({
    queryKey: getApi1FormsSelectablesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].forms.selectables.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1FormsSelectables<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['forms']['selectables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['forms']['selectables']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['forms']['selectables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1FormsSelectablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['forms']['selectables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1FormsSelectablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1FormsSelectables<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['forms']['selectables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['forms']['selectables']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['forms']['selectables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1FormsSelectablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['forms']['selectables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1FormsSelectablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1AccountItemsIdQueryKey(
  params: Parameters<(typeof client.api)['1']['account_items']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/account_items/{id}', params, keyArgs] as const
}

export function getApi1AccountItemsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['account_items']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1AccountItemsIdQueryKey>
  >({
    queryKey: getApi1AccountItemsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .account_items(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1AccountItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['account_items']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1AccountItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1AccountItemsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1AccountItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['account_items']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1AccountItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1AccountItemsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApi1AccountItemsIdMutationKey() {
  return ['api', '/api/1/account_items/{id}', 'PUT'] as const
}

export function getPutApi1AccountItemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['account_items']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1AccountItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].account_items(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1AccountItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['account_items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1AccountItemsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApi1AccountItemsIdMutationKey() {
  return ['api', '/api/1/account_items/{id}', 'DELETE'] as const
}

export function getDeleteApi1AccountItemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['account_items']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1AccountItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].account_items(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1AccountItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['account_items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApi1AccountItemsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApi1AccountItemsQueryKey(
  options: Parameters<(typeof client.api)['1']['account_items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/account_items', keyArgs] as const
}

export function getApi1AccountItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['account_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['account_items']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['account_items']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['account_items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1AccountItemsQueryKey>
  >({
    queryKey: getApi1AccountItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].account_items.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1AccountItems<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['account_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['account_items']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['account_items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1AccountItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['account_items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1AccountItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1AccountItems<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['account_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['account_items']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['account_items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1AccountItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['account_items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1AccountItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApi1AccountItemsMutationKey() {
  return ['api', '/api/1/account_items', 'POST'] as const
}

export function getPostApi1AccountItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['account_items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['account_items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['account_items']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['account_items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1AccountItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].account_items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1AccountItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['account_items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['account_items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['account_items']['post']>[0]
          options?: Parameters<(typeof client.api)['1']['account_items']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1AccountItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApi1AccountItemsCodeUpsertMutationKey() {
  return ['api', '/api/1/account_items/code/upsert', 'PUT'] as const
}

export function getPutApi1AccountItemsCodeUpsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['account_items']['code']['upsert']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['account_items']['code']['upsert']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['account_items']['code']['upsert']['put']>[0]
      options?: Parameters<(typeof client.api)['1']['account_items']['code']['upsert']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1AccountItemsCodeUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].account_items.code.upsert.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1AccountItemsCodeUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['account_items']['code']['upsert']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['account_items']['code']['upsert']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['account_items']['code']['upsert']['put']>[0]
          options?: Parameters<
            (typeof client.api)['1']['account_items']['code']['upsert']['put']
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
  const mutationDefaults = getPutApi1AccountItemsCodeUpsertMutationOptions<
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

export function getApi1TagsQueryKey(
  options: Parameters<(typeof client.api)['1']['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/tags', keyArgs] as const
}

export function getApi1TagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['tags']['get']>>['error'], null>,
>(options: Parameters<(typeof client.api)['1']['tags']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.api)['1']['tags']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApi1TagsQueryKey>
  >({
    queryKey: getApi1TagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1Tags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['tags']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1TagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1Tags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['tags']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1TagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApi1TagsMutationKey() {
  return ['api', '/api/1/tags', 'POST'] as const
}

export function getPostApi1TagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['tags']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.api)['1']['tags']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['tags']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1TagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1Tags<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['tags']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['tags']['post']>[0]
          options?: Parameters<(typeof client.api)['1']['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1TagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1TagsIdQueryKey(
  params: Parameters<(typeof client.api)['1']['tags']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['tags']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/tags/{id}', params, keyArgs] as const
}

export function getApi1TagsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['tags']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['tags']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1TagsIdQueryKey>
  >({
    queryKey: getApi1TagsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .tags(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1TagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['tags']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1TagsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1TagsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1TagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['tags']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1TagsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1TagsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApi1TagsIdMutationKey() {
  return ['api', '/api/1/tags/{id}', 'PUT'] as const
}

export function getPutApi1TagsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['tags']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['tags']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['tags']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1TagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].tags(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1TagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['tags']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['1']['tags']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1TagsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApi1TagsIdMutationKey() {
  return ['api', '/api/1/tags/{id}', 'DELETE'] as const
}

export function getDeleteApi1TagsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['tags']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['1']['tags']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.api)['1']['tags']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1TagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].tags(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1TagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['1']['tags']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.api)['1']['tags']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApi1TagsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1SectionsQueryKey(
  options: Parameters<(typeof client.api)['1']['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/sections', keyArgs] as const
}

export function getApi1SectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['sections']['get']>>['error'], null>,
>(options: Parameters<(typeof client.api)['1']['sections']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['sections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1SectionsQueryKey>
  >({
    queryKey: getApi1SectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].sections.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1Sections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['sections']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1SectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1SectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1Sections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['sections']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1SectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1SectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApi1SectionsMutationKey() {
  return ['api', '/api/1/sections', 'POST'] as const
}

export function getPostApi1SectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['sections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['sections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['sections']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['sections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1SectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].sections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1Sections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['sections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['sections']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['sections']['post']>[0]
          options?: Parameters<(typeof client.api)['1']['sections']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1SectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1SectionsIdQueryKey(
  params: Parameters<(typeof client.api)['1']['sections']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['sections']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/sections/{id}', params, keyArgs] as const
}

export function getApi1SectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['sections']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['sections']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1SectionsIdQueryKey>
  >({
    queryKey: getApi1SectionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .sections(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1SectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['sections']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1SectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['sections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1SectionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1SectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['sections']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1SectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['sections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1SectionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApi1SectionsIdMutationKey() {
  return ['api', '/api/1/sections/{id}', 'PUT'] as const
}

export function getPutApi1SectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['sections']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['sections']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['sections']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1SectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].sections(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1SectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['sections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['sections']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['1']['sections']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1SectionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApi1SectionsIdMutationKey() {
  return ['api', '/api/1/sections/{id}', 'DELETE'] as const
}

export function getDeleteApi1SectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['sections']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['1']['sections']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.api)['1']['sections']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1SectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].sections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1SectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['sections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['1']['sections']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.api)['1']['sections']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApi1SectionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApi1SectionsCodeUpsertMutationKey() {
  return ['api', '/api/1/sections/code/upsert', 'PUT'] as const
}

export function getPutApi1SectionsCodeUpsertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['sections']['code']['upsert']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['sections']['code']['upsert']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['sections']['code']['upsert']['put']>[0]
      options?: Parameters<(typeof client.api)['1']['sections']['code']['upsert']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1SectionsCodeUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].sections.code.upsert.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1SectionsCodeUpsert<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['sections']['code']['upsert']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['sections']['code']['upsert']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['sections']['code']['upsert']['put']>[0]
          options?: Parameters<(typeof client.api)['1']['sections']['code']['upsert']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1SectionsCodeUpsertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1InvoicesQueryKey(
  options: Parameters<(typeof client.api)['1']['invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/invoices', keyArgs] as const
}

export function getApi1InvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['invoices']['get']>>['error'], null>,
>(options: Parameters<(typeof client.api)['1']['invoices']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['invoices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1InvoicesQueryKey>
  >({
    queryKey: getApi1InvoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].invoices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1Invoices<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['invoices']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['invoices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1InvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1InvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1Invoices<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['invoices']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['invoices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1InvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1InvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1InvoicesIdQueryKey(
  params: Parameters<(typeof client.api)['1']['invoices']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['invoices']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/invoices/{id}', params, keyArgs] as const
}

export function getApi1InvoicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['invoices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['invoices']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['invoices']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['invoices']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['invoices']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1InvoicesIdQueryKey>
  >({
    queryKey: getApi1InvoicesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .invoices(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1InvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['invoices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['invoices']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['invoices']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['invoices']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1InvoicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['invoices']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1InvoicesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1InvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['invoices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['invoices']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['invoices']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['invoices']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1InvoicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['invoices']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1InvoicesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1QuotationsQueryKey(
  options: Parameters<(typeof client.api)['1']['quotations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/quotations', keyArgs] as const
}

export function getApi1QuotationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['quotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['quotations']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['quotations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['quotations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1QuotationsQueryKey>
  >({
    queryKey: getApi1QuotationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].quotations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1Quotations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['quotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['quotations']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['quotations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1QuotationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['quotations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1QuotationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1Quotations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['quotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['quotations']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['quotations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1QuotationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['quotations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1QuotationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1QuotationsIdQueryKey(
  params: Parameters<(typeof client.api)['1']['quotations']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['quotations']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/quotations/{id}', params, keyArgs] as const
}

export function getApi1QuotationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['quotations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['quotations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['quotations']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['quotations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['quotations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1QuotationsIdQueryKey>
  >({
    queryKey: getApi1QuotationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .quotations(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1QuotationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['quotations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['quotations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['quotations']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['quotations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1QuotationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['quotations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1QuotationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1QuotationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['quotations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['quotations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['quotations']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['quotations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1QuotationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['quotations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1QuotationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1DealsQueryKey(
  options: Parameters<(typeof client.api)['1']['deals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/deals', keyArgs] as const
}

export function getApi1DealsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['deals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['deals']['get']>>['error'], null>,
>(options: Parameters<(typeof client.api)['1']['deals']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.api)['1']['deals']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApi1DealsQueryKey>
  >({
    queryKey: getApi1DealsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].deals.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1Deals<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['deals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['deals']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['deals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1DealsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['deals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1DealsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1Deals<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['deals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['deals']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['deals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1DealsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['deals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1DealsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApi1DealsMutationKey() {
  return ['api', '/api/1/deals', 'POST'] as const
}

export function getPostApi1DealsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['deals']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['deals']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['deals']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['deals']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1DealsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].deals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1Deals<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['deals']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['deals']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['deals']['post']>[0]
          options?: Parameters<(typeof client.api)['1']['deals']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1DealsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1DealsIdQueryKey(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['deals']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/deals/{id}', params, keyArgs] as const
}

export function getApi1DealsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['deals']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1DealsIdQueryKey>
  >({
    queryKey: getApi1DealsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .deals(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1DealsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1DealsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['deals']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1DealsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1DealsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1DealsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['deals']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1DealsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApi1DealsIdMutationKey() {
  return ['api', '/api/1/deals/{id}', 'PUT'] as const
}

export function getPutApi1DealsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['deals']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['deals']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1DealsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].deals(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1DealsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['deals']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1DealsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApi1DealsIdMutationKey() {
  return ['api', '/api/1/deals/{id}', 'DELETE'] as const
}

export function getDeleteApi1DealsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['deals']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.api)['1']['deals']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1DealsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].deals(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1DealsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.api)['1']['deals']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApi1DealsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApi1DealsIdRenewsMutationKey() {
  return ['api', '/api/1/deals/{id}/renews', 'POST'] as const
}

export function getPostApi1DealsIdRenewsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['deals']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['deals']>['renews']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['renews']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1DealsIdRenewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].deals(params).renews.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1DealsIdRenews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['deals']>['renews']['post']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['renews']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1DealsIdRenewsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApi1DealsIdRenewsRenewIdMutationKey() {
  return ['api', '/api/1/deals/{id}/renews/{renew_id}', 'PUT'] as const
}

export function getPutApi1DealsIdRenewsRenewIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['deals']>['renews']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1DealsIdRenewsRenewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].deals(params).renews(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1DealsIdRenewsRenewId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['deals']>['renews']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['put']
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
  const mutationDefaults = getPutApi1DealsIdRenewsRenewIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApi1DealsIdRenewsRenewIdMutationKey() {
  return ['api', '/api/1/deals/{id}/renews/{renew_id}', 'DELETE'] as const
}

export function getDeleteApi1DealsIdRenewsRenewIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['deals']>['renews']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1DealsIdRenewsRenewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .deals(params)
        .renews(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1DealsIdRenewsRenewId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['deals']>['renews']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['delete']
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
  const mutationDefaults = getDeleteApi1DealsIdRenewsRenewIdMutationOptions<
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

export function getPostApi1DealsIdPaymentsMutationKey() {
  return ['api', '/api/1/deals/{id}/payments', 'POST'] as const
}

export function getPostApi1DealsIdPaymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['deals']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['deals']>['payments']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['payments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1DealsIdPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].deals(params).payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1DealsIdPayments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['deals']>['payments']['post']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['payments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1DealsIdPaymentsMutationOptions<TError, TOnMutateResult>(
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

export function getPutApi1DealsIdPaymentsPaymentIdMutationKey() {
  return ['api', '/api/1/deals/{id}/payments/{payment_id}', 'PUT'] as const
}

export function getPutApi1DealsIdPaymentsPaymentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['deals']>['payments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1DealsIdPaymentsPaymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .deals(params)
        .payments(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1DealsIdPaymentsPaymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['deals']>['payments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['put']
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
  const mutationDefaults = getPutApi1DealsIdPaymentsPaymentIdMutationOptions<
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

export function getDeleteApi1DealsIdPaymentsPaymentIdMutationKey() {
  return ['api', '/api/1/deals/{id}/payments/{payment_id}', 'DELETE'] as const
}

export function getDeleteApi1DealsIdPaymentsPaymentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['deals']>['payments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1DealsIdPaymentsPaymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .deals(params)
        .payments(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1DealsIdPaymentsPaymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['deals']>['payments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['delete']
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
  const mutationDefaults = getDeleteApi1DealsIdPaymentsPaymentIdMutationOptions<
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

export function getApi1ManualJournalsQueryKey(
  options: Parameters<(typeof client.api)['1']['manual_journals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/manual_journals', keyArgs] as const
}

export function getApi1ManualJournalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['manual_journals']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ManualJournalsQueryKey>
  >({
    queryKey: getApi1ManualJournalsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].manual_journals.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ManualJournals<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ManualJournalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['manual_journals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1ManualJournalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1ManualJournals<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ManualJournalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['manual_journals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1ManualJournalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApi1ManualJournalsMutationKey() {
  return ['api', '/api/1/manual_journals', 'POST'] as const
}

export function getPostApi1ManualJournalsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['manual_journals']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['manual_journals']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1ManualJournalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].manual_journals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1ManualJournals<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['manual_journals']['post']>[0]
          options?: Parameters<(typeof client.api)['1']['manual_journals']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1ManualJournalsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1ManualJournalsIdQueryKey(
  params: Parameters<(typeof client.api)['1']['manual_journals']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/manual_journals/{id}', params, keyArgs] as const
}

export function getApi1ManualJournalsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['manual_journals']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ManualJournalsIdQueryKey>
  >({
    queryKey: getApi1ManualJournalsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .manual_journals(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ManualJournalsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['manual_journals']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ManualJournalsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ManualJournalsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ManualJournalsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['manual_journals']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ManualJournalsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ManualJournalsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApi1ManualJournalsIdMutationKey() {
  return ['api', '/api/1/manual_journals/{id}', 'PUT'] as const
}

export function getPutApi1ManualJournalsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['manual_journals']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1ManualJournalsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].manual_journals(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1ManualJournalsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['manual_journals']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1ManualJournalsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApi1ManualJournalsIdMutationKey() {
  return ['api', '/api/1/manual_journals/{id}', 'DELETE'] as const
}

export function getDeleteApi1ManualJournalsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['manual_journals']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1ManualJournalsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].manual_journals(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1ManualJournalsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['manual_journals']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApi1ManualJournalsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApi1UsersQueryKey(
  options: Parameters<(typeof client.api)['1']['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/users', keyArgs] as const
}

export function getApi1UsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['users']['get']>>['error'], null>,
>(options: Parameters<(typeof client.api)['1']['users']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.api)['1']['users']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApi1UsersQueryKey>
  >({
    queryKey: getApi1UsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1Users<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['users']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1Users<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['users']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1UsersMeQueryKey(
  options?: Parameters<(typeof client.api)['1']['users']['me']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/users/me', keyArgs] as const
}

export function getApi1UsersMeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['users']['me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['users']['me']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['1']['users']['me']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['users']['me']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1UsersMeQueryKey>
  >({
    queryKey: getApi1UsersMeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1UsersMe<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['users']['me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['users']['me']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['users']['me']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1UsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['1']['users']['me']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApi1UsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1UsersMe<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['users']['me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['users']['me']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['users']['me']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1UsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['1']['users']['me']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApi1UsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApi1UsersMeMutationKey() {
  return ['api', '/api/1/users/me', 'PUT'] as const
}

export function getPutApi1UsersMeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['users']['me']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['users']['me']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['users']['me']['put']>[0]
      options?: Parameters<(typeof client.api)['1']['users']['me']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1UsersMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].users.me.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1UsersMe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['users']['me']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['users']['me']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['users']['me']['put']>[0]
          options?: Parameters<(typeof client.api)['1']['users']['me']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1UsersMeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1UsersCapabilitiesQueryKey(
  options: Parameters<(typeof client.api)['1']['users']['capabilities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/users/capabilities', keyArgs] as const
}

export function getApi1UsersCapabilitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['users']['capabilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['users']['capabilities']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['users']['capabilities']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['users']['capabilities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1UsersCapabilitiesQueryKey>
  >({
    queryKey: getApi1UsersCapabilitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].users.capabilities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1UsersCapabilities<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['users']['capabilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['users']['capabilities']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['users']['capabilities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1UsersCapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['users']['capabilities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1UsersCapabilitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1UsersCapabilities<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['users']['capabilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['users']['capabilities']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['users']['capabilities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1UsersCapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['users']['capabilities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1UsersCapabilitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1CompaniesQueryKey() {
  return ['api', '/api/1/companies'] as const
}

export function getApi1CompaniesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['companies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['companies']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['1']['companies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['companies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1CompaniesQueryKey>
  >({
    queryKey: getApi1CompaniesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].companies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1Companies<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['companies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['companies']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['companies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1CompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['1']['companies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApi1CompaniesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1Companies<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['companies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['companies']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['companies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1CompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['1']['companies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApi1CompaniesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1CompaniesIdQueryKey(
  params: Parameters<(typeof client.api)['1']['companies']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['1']['companies']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/companies/{id}', params, keyArgs] as const
}

export function getApi1CompaniesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['companies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['companies']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['companies']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['1']['companies']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['companies']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1CompaniesIdQueryKey>
  >({
    queryKey: getApi1CompaniesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .companies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1CompaniesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['companies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['companies']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['companies']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['companies']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1CompaniesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['1']['companies']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApi1CompaniesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1CompaniesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['companies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['companies']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['companies']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['companies']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1CompaniesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['1']['companies']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApi1CompaniesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1ItemsQueryKey(
  options: Parameters<(typeof client.api)['1']['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/items', keyArgs] as const
}

export function getApi1ItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['items']['get']>>['error'], null>,
>(options: Parameters<(typeof client.api)['1']['items']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.api)['1']['items']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ItemsQueryKey>
  >({
    queryKey: getApi1ItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].items.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1Items<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['items']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1ItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1Items<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['items']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1ItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApi1ItemsMutationKey() {
  return ['api', '/api/1/items', 'POST'] as const
}

export function getPostApi1ItemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['items']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['items']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1ItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1Items<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['items']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['items']['post']>[0]
          options?: Parameters<(typeof client.api)['1']['items']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1ItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1ItemsIdQueryKey(
  params: Parameters<(typeof client.api)['1']['items']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['items']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/items/{id}', params, keyArgs] as const
}

export function getApi1ItemsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['items']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['items']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ItemsIdQueryKey>
  >({
    queryKey: getApi1ItemsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .items(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['items']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1ItemsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1ItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['items']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1ItemsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApi1ItemsIdMutationKey() {
  return ['api', '/api/1/items/{id}', 'PUT'] as const
}

export function getPutApi1ItemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['items']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['items']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['items']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1ItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].items(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1ItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['items']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['1']['items']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1ItemsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApi1ItemsIdMutationKey() {
  return ['api', '/api/1/items/{id}', 'DELETE'] as const
}

export function getDeleteApi1ItemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['items']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['1']['items']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.api)['1']['items']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1ItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].items(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1ItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['1']['items']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.api)['1']['items']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApi1ItemsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApi1ItemsCodeUpsertMutationKey() {
  return ['api', '/api/1/items/code/upsert', 'PUT'] as const
}

export function getPutApi1ItemsCodeUpsertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['items']['code']['upsert']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['items']['code']['upsert']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['items']['code']['upsert']['put']>[0]
      options?: Parameters<(typeof client.api)['1']['items']['code']['upsert']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1ItemsCodeUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].items.code.upsert.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1ItemsCodeUpsert<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['items']['code']['upsert']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['items']['code']['upsert']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['items']['code']['upsert']['put']>[0]
          options?: Parameters<(typeof client.api)['1']['items']['code']['upsert']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1ItemsCodeUpsertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1TaxesCodesQueryKey() {
  return ['api', '/api/1/taxes/codes'] as const
}

export function getApi1TaxesCodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['taxes']['codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['taxes']['codes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['1']['taxes']['codes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['taxes']['codes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1TaxesCodesQueryKey>
  >({
    queryKey: getApi1TaxesCodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].taxes.codes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1TaxesCodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['taxes']['codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['taxes']['codes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['taxes']['codes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1TaxesCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['1']['taxes']['codes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApi1TaxesCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1TaxesCodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['taxes']['codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['taxes']['codes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['taxes']['codes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1TaxesCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['1']['taxes']['codes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApi1TaxesCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1TaxesCodesCodeQueryKey(
  params: Parameters<(typeof client.api)['1']['taxes']['codes']>[0],
) {
  return ['api', '/api/1/taxes/codes/{code}', params] as const
}

export function getApi1TaxesCodesCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['taxes']['codes']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1TaxesCodesCodeQueryKey>
  >({
    queryKey: getApi1TaxesCodesCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].taxes
        .codes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1TaxesCodesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['taxes']['codes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1TaxesCodesCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApi1TaxesCodesCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1TaxesCodesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['taxes']['codes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1TaxesCodesCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApi1TaxesCodesCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1TaxesCompaniesCompanyIdQueryKey(
  params: Parameters<(typeof client.api)['1']['taxes']['companies']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/taxes/companies/{company_id}', params, keyArgs] as const
}

export function getApi1TaxesCompaniesCompanyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['taxes']['companies']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1TaxesCompaniesCompanyIdQueryKey>
  >({
    queryKey: getApi1TaxesCompaniesCompanyIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].taxes
        .companies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1TaxesCompaniesCompanyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['taxes']['companies']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1TaxesCompaniesCompanyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi1TaxesCompaniesCompanyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1TaxesCompaniesCompanyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['taxes']['companies']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1TaxesCompaniesCompanyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi1TaxesCompaniesCompanyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi1WalletablesQueryKey(
  options: Parameters<(typeof client.api)['1']['walletables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/walletables', keyArgs] as const
}

export function getApi1WalletablesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['walletables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['walletables']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['walletables']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['walletables']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1WalletablesQueryKey>
  >({
    queryKey: getApi1WalletablesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].walletables.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1Walletables<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['walletables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['walletables']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['walletables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1WalletablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['walletables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1WalletablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1Walletables<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['walletables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['walletables']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['walletables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1WalletablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['walletables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1WalletablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApi1WalletablesMutationKey() {
  return ['api', '/api/1/walletables', 'POST'] as const
}

export function getPostApi1WalletablesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['walletables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['walletables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['walletables']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['walletables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1WalletablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].walletables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1Walletables<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['walletables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['walletables']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['walletables']['post']>[0]
          options?: Parameters<(typeof client.api)['1']['walletables']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1WalletablesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1WalletablesTypeIdQueryKey(
  params: Parameters<(typeof client.api)['1']['walletables']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['walletables']>>[0],
  options: Parameters<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/walletables/{type}/{id}', params, params2, keyArgs] as const
}

export function getApi1WalletablesTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['walletables']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['walletables']>>[0],
  options: Parameters<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1WalletablesTypeIdQueryKey>
  >({
    queryKey: getApi1WalletablesTypeIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .walletables(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1WalletablesTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['walletables']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['walletables']>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1WalletablesTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1WalletablesTypeIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1WalletablesTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['walletables']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['walletables']>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1WalletablesTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1WalletablesTypeIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApi1WalletablesTypeIdMutationKey() {
  return ['api', '/api/1/walletables/{type}/{id}', 'PUT'] as const
}

export function getPutApi1WalletablesTypeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['walletables']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['walletables']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1WalletablesTypeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].walletables(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1WalletablesTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['walletables']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['walletables']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['put']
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
  const mutationDefaults = getPutApi1WalletablesTypeIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApi1WalletablesTypeIdMutationKey() {
  return ['api', '/api/1/walletables/{type}/{id}', 'DELETE'] as const
}

export function getDeleteApi1WalletablesTypeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['walletables']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['walletables']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1WalletablesTypeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .walletables(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1WalletablesTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['walletables']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['walletables']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['delete']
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
  const mutationDefaults = getDeleteApi1WalletablesTypeIdMutationOptions<TError, TOnMutateResult>(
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

export function getApi1BanksQueryKey(
  options?: Parameters<(typeof client.api)['1']['banks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/banks', keyArgs] as const
}

export function getApi1BanksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['banks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['banks']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.api)['1']['banks']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.api)['1']['banks']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApi1BanksQueryKey>
  >({
    queryKey: getApi1BanksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].banks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1Banks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['banks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['banks']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['banks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1BanksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['1']['banks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApi1BanksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1Banks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['banks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['banks']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['banks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1BanksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['1']['banks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApi1BanksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1BanksIdQueryKey(params: Parameters<(typeof client.api)['1']['banks']>[0]) {
  return ['api', '/api/1/banks/{id}', params] as const
}

export function getApi1BanksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['banks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['banks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['banks']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['1']['banks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['banks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1BanksIdQueryKey>
  >({
    queryKey: getApi1BanksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .banks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1BanksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['banks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['banks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['banks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['banks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1BanksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['1']['banks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApi1BanksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1BanksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['banks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['banks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['banks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['banks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1BanksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['1']['banks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApi1BanksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1TransfersQueryKey(
  options: Parameters<(typeof client.api)['1']['transfers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/transfers', keyArgs] as const
}

export function getApi1TransfersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['transfers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['transfers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['transfers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1TransfersQueryKey>
  >({
    queryKey: getApi1TransfersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].transfers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1Transfers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['transfers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['transfers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1TransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['transfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1TransfersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1Transfers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['transfers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['transfers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1TransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['transfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1TransfersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApi1TransfersMutationKey() {
  return ['api', '/api/1/transfers', 'POST'] as const
}

export function getPostApi1TransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['transfers']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['transfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1TransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1Transfers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['transfers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['transfers']['post']>[0]
          options?: Parameters<(typeof client.api)['1']['transfers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1TransfersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1TransfersIdQueryKey(
  params: Parameters<(typeof client.api)['1']['transfers']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/transfers/{id}', params, keyArgs] as const
}

export function getApi1TransfersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['transfers']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1TransfersIdQueryKey>
  >({
    queryKey: getApi1TransfersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .transfers(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1TransfersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['transfers']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1TransfersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1TransfersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1TransfersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['transfers']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1TransfersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1TransfersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApi1TransfersIdMutationKey() {
  return ['api', '/api/1/transfers/{id}', 'PUT'] as const
}

export function getPutApi1TransfersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['transfers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1TransfersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].transfers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1TransfersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['transfers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1TransfersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApi1TransfersIdMutationKey() {
  return ['api', '/api/1/transfers/{id}', 'DELETE'] as const
}

export function getDeleteApi1TransfersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['transfers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1TransfersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].transfers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1TransfersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['transfers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApi1TransfersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1WalletTxnsQueryKey(
  options: Parameters<(typeof client.api)['1']['wallet_txns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/wallet_txns', keyArgs] as const
}

export function getApi1WalletTxnsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['wallet_txns']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1WalletTxnsQueryKey>
  >({
    queryKey: getApi1WalletTxnsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].wallet_txns.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1WalletTxns<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1WalletTxnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['wallet_txns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1WalletTxnsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1WalletTxns<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1WalletTxnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['wallet_txns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1WalletTxnsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApi1WalletTxnsMutationKey() {
  return ['api', '/api/1/wallet_txns', 'POST'] as const
}

export function getPostApi1WalletTxnsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['wallet_txns']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['wallet_txns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1WalletTxnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].wallet_txns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1WalletTxns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['wallet_txns']['post']>[0]
          options?: Parameters<(typeof client.api)['1']['wallet_txns']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1WalletTxnsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1WalletTxnsIdQueryKey(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/wallet_txns/{id}', params, keyArgs] as const
}

export function getApi1WalletTxnsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1WalletTxnsIdQueryKey>
  >({
    queryKey: getApi1WalletTxnsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .wallet_txns(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1WalletTxnsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1WalletTxnsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1WalletTxnsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1WalletTxnsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1WalletTxnsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1WalletTxnsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApi1WalletTxnsIdMutationKey() {
  return ['api', '/api/1/wallet_txns/{id}', 'DELETE'] as const
}

export function getDeleteApi1WalletTxnsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['wallet_txns']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1WalletTxnsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].wallet_txns(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1WalletTxnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApi1WalletTxnsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApi1WalletTxnsIdReconcileMutationKey() {
  return ['api', '/api/1/wallet_txns/{id}/reconcile', 'POST'] as const
}

export function getPostApi1WalletTxnsIdReconcileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['reconcile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['wallet_txns']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['reconcile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['reconcile']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['1']['wallet_txns']>['reconcile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1WalletTxnsIdReconcileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .wallet_txns(params)
        .reconcile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1WalletTxnsIdReconcile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['reconcile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['reconcile']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api)['1']['wallet_txns']>['reconcile']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['1']['wallet_txns']>['reconcile']['post']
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
  const mutationDefaults = getPostApi1WalletTxnsIdReconcileMutationOptions<TError, TOnMutateResult>(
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

export function getPostApi1WalletTxnsIdCreateDealMutationKey() {
  return ['api', '/api/1/wallet_txns/{id}/create_deal', 'POST'] as const
}

export function getPostApi1WalletTxnsIdCreateDealMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['create_deal']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['wallet_txns']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['create_deal']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api)['1']['wallet_txns']>['create_deal']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['1']['wallet_txns']>['create_deal']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1WalletTxnsIdCreateDealMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .wallet_txns(params)
        .create_deal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1WalletTxnsIdCreateDeal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['create_deal']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['create_deal']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api)['1']['wallet_txns']>['create_deal']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['1']['wallet_txns']>['create_deal']['post']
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
  const mutationDefaults = getPostApi1WalletTxnsIdCreateDealMutationOptions<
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

export function getPostApi1WalletTxnsIdCreateTransferMutationKey() {
  return ['api', '/api/1/wallet_txns/{id}/create_transfer', 'POST'] as const
}

export function getPostApi1WalletTxnsIdCreateTransferMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['create_transfer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['wallet_txns']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['create_transfer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api)['1']['wallet_txns']>['create_transfer']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['1']['wallet_txns']>['create_transfer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1WalletTxnsIdCreateTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .wallet_txns(params)
        .create_transfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1WalletTxnsIdCreateTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['create_transfer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['1']['wallet_txns']>['create_transfer']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api)['1']['wallet_txns']>['create_transfer']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['1']['wallet_txns']>['create_transfer']['post']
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
  const mutationDefaults = getPostApi1WalletTxnsIdCreateTransferMutationOptions<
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

export function getPostApi1WalletTxnsIdCreatePrivateDealMutationKey() {
  return ['api', '/api/1/wallet_txns/{id}/create_private_deal', 'POST'] as const
}

export function getPostApi1WalletTxnsIdCreatePrivateDealMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['create_private_deal']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['wallet_txns']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['create_private_deal']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api)['1']['wallet_txns']>['create_private_deal']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['1']['wallet_txns']>['create_private_deal']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1WalletTxnsIdCreatePrivateDealMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .wallet_txns(params)
        .create_private_deal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1WalletTxnsIdCreatePrivateDeal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['create_private_deal']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['1']['wallet_txns']>['create_private_deal']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api)['1']['wallet_txns']>['create_private_deal']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['1']['wallet_txns']>['create_private_deal']['post']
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
  const mutationDefaults = getPostApi1WalletTxnsIdCreatePrivateDealMutationOptions<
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

export function getPostApi1WalletTxnsIdIgnoreMutationKey() {
  return ['api', '/api/1/wallet_txns/{id}/ignore', 'POST'] as const
}

export function getPostApi1WalletTxnsIdIgnoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['ignore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['wallet_txns']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['ignore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['ignore']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['ignore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1WalletTxnsIdIgnoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].wallet_txns(params).ignore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1WalletTxnsIdIgnore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['ignore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['ignore']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['ignore']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['1']['wallet_txns']>['ignore']['post']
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
  const mutationDefaults = getPostApi1WalletTxnsIdIgnoreMutationOptions<TError, TOnMutateResult>(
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

export function getPostApi1WalletTxnsIdResetMutationKey() {
  return ['api', '/api/1/wallet_txns/{id}/reset', 'POST'] as const
}

export function getPostApi1WalletTxnsIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['wallet_txns']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['reset']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['reset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1WalletTxnsIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].wallet_txns(params).reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1WalletTxnsIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['reset']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['reset']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['1']['wallet_txns']>['reset']['post']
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
  const mutationDefaults = getPostApi1WalletTxnsIdResetMutationOptions<TError, TOnMutateResult>(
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

export function getApi1JournalsQueryKey(
  options: Parameters<(typeof client.api)['1']['journals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/journals', keyArgs] as const
}

export function getApi1JournalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['journals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['journals']['get']>>['error'], null>,
>(options: Parameters<(typeof client.api)['1']['journals']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['journals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1JournalsQueryKey>
  >({
    queryKey: getApi1JournalsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].journals.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1Journals<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['journals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['journals']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['journals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1JournalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['journals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1JournalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1Journals<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['journals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['journals']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['journals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1JournalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['journals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1JournalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1JournalsReportsIdStatusQueryKey(
  params: Parameters<(typeof client.api)['1']['journals']['reports']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/journals/reports/{id}/status', params, keyArgs] as const
}

export function getApi1JournalsReportsIdStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['journals']['reports']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1JournalsReportsIdStatusQueryKey>
  >({
    queryKey: getApi1JournalsReportsIdStatusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].journals
        .reports(params)
        .status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1JournalsReportsIdStatus<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['journals']['reports']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1JournalsReportsIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1JournalsReportsIdStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1JournalsReportsIdStatus<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['journals']['reports']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1JournalsReportsIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1JournalsReportsIdStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi1JournalsReportsIdDownloadQueryKey(
  params: Parameters<(typeof client.api)['1']['journals']['reports']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/journals/reports/{id}/download', params, keyArgs] as const
}

export function getApi1JournalsReportsIdDownloadQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['journals']['reports']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1JournalsReportsIdDownloadQueryKey>
  >({
    queryKey: getApi1JournalsReportsIdDownloadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].journals
        .reports(params)
        .download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1JournalsReportsIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['journals']['reports']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1JournalsReportsIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1JournalsReportsIdDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1JournalsReportsIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['journals']['reports']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1JournalsReportsIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1JournalsReportsIdDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi1JournalsSearchMutationKey() {
  return ['api', '/api/1/journals/search', 'POST'] as const
}

export function getPostApi1JournalsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['journals']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['journals']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['journals']['search']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['journals']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1JournalsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].journals.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1JournalsSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['journals']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['journals']['search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['journals']['search']['post']>[0]
          options?: Parameters<(typeof client.api)['1']['journals']['search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1JournalsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1ReportsTrialBsQueryKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_bs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_bs', keyArgs] as const
}

export function getApi1ReportsTrialBsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['reports']['trial_bs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReportsTrialBsQueryKey>
  >({
    queryKey: getApi1ReportsTrialBsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].reports.trial_bs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReportsTrialBs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialBsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_bs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1ReportsTrialBsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1ReportsTrialBs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialBsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_bs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1ReportsTrialBsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1ReportsTrialBsTwoYearsQueryKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_bs_two_years', keyArgs] as const
}

export function getApi1ReportsTrialBsTwoYearsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReportsTrialBsTwoYearsQueryKey>
  >({
    queryKey: getApi1ReportsTrialBsTwoYearsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].reports.trial_bs_two_years.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReportsTrialBsTwoYears<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialBsTwoYearsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1ReportsTrialBsTwoYearsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1ReportsTrialBsTwoYears<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialBsTwoYearsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1ReportsTrialBsTwoYearsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1ReportsTrialBsThreeYearsQueryKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_bs_three_years', keyArgs] as const
}

export function getApi1ReportsTrialBsThreeYearsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReportsTrialBsThreeYearsQueryKey>
  >({
    queryKey: getApi1ReportsTrialBsThreeYearsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].reports.trial_bs_three_years.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReportsTrialBsThreeYears<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialBsThreeYearsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ReportsTrialBsThreeYearsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ReportsTrialBsThreeYears<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialBsThreeYearsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ReportsTrialBsThreeYearsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi1ReportsTrialPlQueryKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_pl', keyArgs] as const
}

export function getApi1ReportsTrialPlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['reports']['trial_pl']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReportsTrialPlQueryKey>
  >({
    queryKey: getApi1ReportsTrialPlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].reports.trial_pl.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReportsTrialPl<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialPlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_pl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1ReportsTrialPlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1ReportsTrialPl<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialPlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_pl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1ReportsTrialPlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1ReportsTrialPlTwoYearsQueryKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_pl_two_years', keyArgs] as const
}

export function getApi1ReportsTrialPlTwoYearsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReportsTrialPlTwoYearsQueryKey>
  >({
    queryKey: getApi1ReportsTrialPlTwoYearsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].reports.trial_pl_two_years.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReportsTrialPlTwoYears<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialPlTwoYearsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1ReportsTrialPlTwoYearsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1ReportsTrialPlTwoYears<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialPlTwoYearsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1ReportsTrialPlTwoYearsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1ReportsTrialPlThreeYearsQueryKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_pl_three_years', keyArgs] as const
}

export function getApi1ReportsTrialPlThreeYearsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReportsTrialPlThreeYearsQueryKey>
  >({
    queryKey: getApi1ReportsTrialPlThreeYearsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].reports.trial_pl_three_years.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReportsTrialPlThreeYears<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialPlThreeYearsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ReportsTrialPlThreeYearsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ReportsTrialPlThreeYears<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialPlThreeYearsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ReportsTrialPlThreeYearsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi1ReportsTrialPlSectionsQueryKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_pl_sections', keyArgs] as const
}

export function getApi1ReportsTrialPlSectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReportsTrialPlSectionsQueryKey>
  >({
    queryKey: getApi1ReportsTrialPlSectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].reports.trial_pl_sections.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReportsTrialPlSections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialPlSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1ReportsTrialPlSectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1ReportsTrialPlSections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialPlSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1ReportsTrialPlSectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1ReportsTrialPlSegment1TagsQueryKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_pl_segment_1_tags', keyArgs] as const
}

export function getApi1ReportsTrialPlSegment1TagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReportsTrialPlSegment1TagsQueryKey>
  >({
    queryKey: getApi1ReportsTrialPlSegment1TagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].reports.trial_pl_segment_1_tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReportsTrialPlSegment1Tags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialPlSegment1TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ReportsTrialPlSegment1TagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ReportsTrialPlSegment1Tags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialPlSegment1TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ReportsTrialPlSegment1TagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi1ReportsTrialPlSegment2TagsQueryKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_pl_segment_2_tags', keyArgs] as const
}

export function getApi1ReportsTrialPlSegment2TagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReportsTrialPlSegment2TagsQueryKey>
  >({
    queryKey: getApi1ReportsTrialPlSegment2TagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].reports.trial_pl_segment_2_tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReportsTrialPlSegment2Tags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialPlSegment2TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ReportsTrialPlSegment2TagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ReportsTrialPlSegment2Tags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialPlSegment2TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ReportsTrialPlSegment2TagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi1ReportsTrialPlSegment3TagsQueryKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_pl_segment_3_tags', keyArgs] as const
}

export function getApi1ReportsTrialPlSegment3TagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReportsTrialPlSegment3TagsQueryKey>
  >({
    queryKey: getApi1ReportsTrialPlSegment3TagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].reports.trial_pl_segment_3_tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReportsTrialPlSegment3Tags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialPlSegment3TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ReportsTrialPlSegment3TagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ReportsTrialPlSegment3Tags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialPlSegment3TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ReportsTrialPlSegment3TagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi1ReportsTrialCrQueryKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_cr', keyArgs] as const
}

export function getApi1ReportsTrialCrQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['reports']['trial_cr']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReportsTrialCrQueryKey>
  >({
    queryKey: getApi1ReportsTrialCrQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].reports.trial_cr.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReportsTrialCr<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialCrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_cr']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1ReportsTrialCrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1ReportsTrialCr<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialCrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_cr']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1ReportsTrialCrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1ReportsTrialCrTwoYearsQueryKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_cr_two_years', keyArgs] as const
}

export function getApi1ReportsTrialCrTwoYearsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReportsTrialCrTwoYearsQueryKey>
  >({
    queryKey: getApi1ReportsTrialCrTwoYearsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].reports.trial_cr_two_years.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReportsTrialCrTwoYears<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialCrTwoYearsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1ReportsTrialCrTwoYearsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1ReportsTrialCrTwoYears<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialCrTwoYearsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1ReportsTrialCrTwoYearsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1ReportsTrialCrThreeYearsQueryKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_cr_three_years', keyArgs] as const
}

export function getApi1ReportsTrialCrThreeYearsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReportsTrialCrThreeYearsQueryKey>
  >({
    queryKey: getApi1ReportsTrialCrThreeYearsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].reports.trial_cr_three_years.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReportsTrialCrThreeYears<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialCrThreeYearsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ReportsTrialCrThreeYearsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ReportsTrialCrThreeYears<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialCrThreeYearsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ReportsTrialCrThreeYearsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi1ReportsTrialCrSectionsQueryKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_cr_sections', keyArgs] as const
}

export function getApi1ReportsTrialCrSectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReportsTrialCrSectionsQueryKey>
  >({
    queryKey: getApi1ReportsTrialCrSectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].reports.trial_cr_sections.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReportsTrialCrSections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialCrSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1ReportsTrialCrSectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1ReportsTrialCrSections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialCrSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1ReportsTrialCrSectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1ReportsTrialCrSegment1TagsQueryKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_cr_segment_1_tags', keyArgs] as const
}

export function getApi1ReportsTrialCrSegment1TagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReportsTrialCrSegment1TagsQueryKey>
  >({
    queryKey: getApi1ReportsTrialCrSegment1TagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].reports.trial_cr_segment_1_tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReportsTrialCrSegment1Tags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialCrSegment1TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ReportsTrialCrSegment1TagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ReportsTrialCrSegment1Tags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialCrSegment1TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ReportsTrialCrSegment1TagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi1ReportsTrialCrSegment2TagsQueryKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_cr_segment_2_tags', keyArgs] as const
}

export function getApi1ReportsTrialCrSegment2TagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReportsTrialCrSegment2TagsQueryKey>
  >({
    queryKey: getApi1ReportsTrialCrSegment2TagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].reports.trial_cr_segment_2_tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReportsTrialCrSegment2Tags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialCrSegment2TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ReportsTrialCrSegment2TagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ReportsTrialCrSegment2Tags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialCrSegment2TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ReportsTrialCrSegment2TagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi1ReportsTrialCrSegment3TagsQueryKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_cr_segment_3_tags', keyArgs] as const
}

export function getApi1ReportsTrialCrSegment3TagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReportsTrialCrSegment3TagsQueryKey>
  >({
    queryKey: getApi1ReportsTrialCrSegment3TagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].reports.trial_cr_segment_3_tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReportsTrialCrSegment3Tags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialCrSegment3TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ReportsTrialCrSegment3TagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ReportsTrialCrSegment3Tags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsTrialCrSegment3TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ReportsTrialCrSegment3TagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi1ReportsGeneralLedgersQueryKey(
  options: Parameters<(typeof client.api)['1']['reports']['general_ledgers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/general_ledgers', keyArgs] as const
}

export function getApi1ReportsGeneralLedgersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['general_ledgers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['general_ledgers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['reports']['general_ledgers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['general_ledgers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReportsGeneralLedgersQueryKey>
  >({
    queryKey: getApi1ReportsGeneralLedgersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].reports.general_ledgers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReportsGeneralLedgers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['general_ledgers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['general_ledgers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['general_ledgers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsGeneralLedgersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['general_ledgers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1ReportsGeneralLedgersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1ReportsGeneralLedgers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['general_ledgers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['general_ledgers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['reports']['general_ledgers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReportsGeneralLedgersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['reports']['general_ledgers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1ReportsGeneralLedgersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1ReceiptsQueryKey(
  options: Parameters<(typeof client.api)['1']['receipts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/receipts', keyArgs] as const
}

export function getApi1ReceiptsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['receipts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['receipts']['get']>>['error'], null>,
>(options: Parameters<(typeof client.api)['1']['receipts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['receipts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReceiptsQueryKey>
  >({
    queryKey: getApi1ReceiptsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].receipts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1Receipts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['receipts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['receipts']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['receipts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReceiptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['receipts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1ReceiptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1Receipts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['receipts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['receipts']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['receipts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReceiptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['receipts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1ReceiptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApi1ReceiptsMutationKey() {
  return ['api', '/api/1/receipts', 'POST'] as const
}

export function getPostApi1ReceiptsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['receipts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['receipts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['receipts']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['receipts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1ReceiptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].receipts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1Receipts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['receipts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['receipts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['receipts']['post']>[0]
          options?: Parameters<(typeof client.api)['1']['receipts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1ReceiptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1ReceiptsIdQueryKey(
  params: Parameters<(typeof client.api)['1']['receipts']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/receipts/{id}', params, keyArgs] as const
}

export function getApi1ReceiptsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['receipts']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReceiptsIdQueryKey>
  >({
    queryKey: getApi1ReceiptsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .receipts(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReceiptsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['receipts']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReceiptsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1ReceiptsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1ReceiptsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['receipts']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReceiptsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1ReceiptsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApi1ReceiptsIdMutationKey() {
  return ['api', '/api/1/receipts/{id}', 'PUT'] as const
}

export function getPutApi1ReceiptsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['receipts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1ReceiptsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].receipts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1ReceiptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['receipts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1ReceiptsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApi1ReceiptsIdMutationKey() {
  return ['api', '/api/1/receipts/{id}', 'DELETE'] as const
}

export function getDeleteApi1ReceiptsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['receipts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1ReceiptsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].receipts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1ReceiptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['receipts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApi1ReceiptsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1ReceiptsIdDownloadQueryKey(
  params: Parameters<(typeof client.api)['1']['receipts']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/receipts/{id}/download', params, keyArgs] as const
}

export function getApi1ReceiptsIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['receipts']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ReceiptsIdDownloadQueryKey>
  >({
    queryKey: getApi1ReceiptsIdDownloadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .receipts(params)
        .download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ReceiptsIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['receipts']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReceiptsIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ReceiptsIdDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ReceiptsIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['receipts']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ReceiptsIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ReceiptsIdDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi1ExpenseApplicationsQueryKey(
  options: Parameters<(typeof client.api)['1']['expense_applications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/expense_applications', keyArgs] as const
}

export function getApi1ExpenseApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['expense_applications']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ExpenseApplicationsQueryKey>
  >({
    queryKey: getApi1ExpenseApplicationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].expense_applications.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ExpenseApplications<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ExpenseApplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['expense_applications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1ExpenseApplicationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1ExpenseApplications<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ExpenseApplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['expense_applications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1ExpenseApplicationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApi1ExpenseApplicationsMutationKey() {
  return ['api', '/api/1/expense_applications', 'POST'] as const
}

export function getPostApi1ExpenseApplicationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['expense_applications']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['expense_applications']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1ExpenseApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].expense_applications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1ExpenseApplications<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['expense_applications']['post']>[0]
          options?: Parameters<(typeof client.api)['1']['expense_applications']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1ExpenseApplicationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1ExpenseApplicationsIdQueryKey(
  params: Parameters<(typeof client.api)['1']['expense_applications']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/expense_applications/{id}', params, keyArgs] as const
}

export function getApi1ExpenseApplicationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ExpenseApplicationsIdQueryKey>
  >({
    queryKey: getApi1ExpenseApplicationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .expense_applications(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ExpenseApplicationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ExpenseApplicationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ExpenseApplicationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ExpenseApplicationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ExpenseApplicationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ExpenseApplicationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApi1ExpenseApplicationsIdMutationKey() {
  return ['api', '/api/1/expense_applications/{id}', 'PUT'] as const
}

export function getPutApi1ExpenseApplicationsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['expense_applications']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1ExpenseApplicationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].expense_applications(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1ExpenseApplicationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['1']['expense_applications']>['put']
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
  const mutationDefaults = getPutApi1ExpenseApplicationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApi1ExpenseApplicationsIdMutationKey() {
  return ['api', '/api/1/expense_applications/{id}', 'DELETE'] as const
}

export function getDeleteApi1ExpenseApplicationsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['expense_applications']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1ExpenseApplicationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .expense_applications(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1ExpenseApplicationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api)['1']['expense_applications']>['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.api)['1']['expense_applications']>['delete']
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
  const mutationDefaults = getDeleteApi1ExpenseApplicationsIdMutationOptions<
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

export function getPostApi1ExpenseApplicationsIdActionsMutationKey() {
  return ['api', '/api/1/expense_applications/{id}/actions', 'POST'] as const
}

export function getPostApi1ExpenseApplicationsIdActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['actions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['expense_applications']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['actions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api)['1']['expense_applications']>['actions']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['1']['expense_applications']>['actions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1ExpenseApplicationsIdActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .expense_applications(params)
        .actions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1ExpenseApplicationsIdActions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['actions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['1']['expense_applications']>['actions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api)['1']['expense_applications']>['actions']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['1']['expense_applications']>['actions']['post']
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
  const mutationDefaults = getPostApi1ExpenseApplicationsIdActionsMutationOptions<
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

export function getPutApi1ExpenseApplicationsIdParentApprovableRequestsMutationKey() {
  return ['api', '/api/1/expense_applications/{id}/parent_approvable_requests', 'PUT'] as const
}

export function getPutApi1ExpenseApplicationsIdParentApprovableRequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api)['1']['expense_applications']
        >['parent_approvable_requests']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['expense_applications']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.api)['1']['expense_applications']
          >['parent_approvable_requests']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.api)['1']['expense_applications']
        >['parent_approvable_requests']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.api)['1']['expense_applications']
        >['parent_approvable_requests']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1ExpenseApplicationsIdParentApprovableRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .expense_applications(params)
        .parent_approvable_requests.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1ExpenseApplicationsIdParentApprovableRequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api)['1']['expense_applications']
        >['parent_approvable_requests']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.api)['1']['expense_applications']
              >['parent_approvable_requests']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.api)['1']['expense_applications']
            >['parent_approvable_requests']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.api)['1']['expense_applications']
            >['parent_approvable_requests']['put']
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
  const mutationDefaults = getPutApi1ExpenseApplicationsIdParentApprovableRequestsMutationOptions<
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

export function getApi1ExpenseApplicationsCurrenciesQueryKey(
  options: Parameters<(typeof client.api)['1']['expense_applications']['currencies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/expense_applications/currencies', keyArgs] as const
}

export function getApi1ExpenseApplicationsCurrenciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['expense_applications']['currencies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ExpenseApplicationsCurrenciesQueryKey>
  >({
    queryKey: getApi1ExpenseApplicationsCurrenciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].expense_applications.currencies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ExpenseApplicationsCurrencies<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ExpenseApplicationsCurrenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['expense_applications']['currencies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ExpenseApplicationsCurrenciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ExpenseApplicationsCurrencies<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ExpenseApplicationsCurrenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['expense_applications']['currencies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ExpenseApplicationsCurrenciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi1ExpenseApplicationsCurrenciesMutationKey() {
  return ['api', '/api/1/expense_applications/currencies', 'POST'] as const
}

export function getPostApi1ExpenseApplicationsCurrenciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['expense_applications']['currencies']['post']>[0]
      options?: Parameters<
        (typeof client.api)['1']['expense_applications']['currencies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1ExpenseApplicationsCurrenciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].expense_applications.currencies.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1ExpenseApplicationsCurrencies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.api)['1']['expense_applications']['currencies']['post']
          >[0]
          options?: Parameters<
            (typeof client.api)['1']['expense_applications']['currencies']['post']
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
  const mutationDefaults = getPostApi1ExpenseApplicationsCurrenciesMutationOptions<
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

export function getApi1ExpenseApplicationsCurrenciesIdQueryKey(
  params: Parameters<(typeof client.api)['1']['expense_applications']['currencies']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/expense_applications/currencies/{id}', params, keyArgs] as const
}

export function getApi1ExpenseApplicationsCurrenciesIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']['currencies']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ExpenseApplicationsCurrenciesIdQueryKey>
  >({
    queryKey: getApi1ExpenseApplicationsCurrenciesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].expense_applications
        .currencies(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ExpenseApplicationsCurrenciesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']['currencies']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ExpenseApplicationsCurrenciesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ExpenseApplicationsCurrenciesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ExpenseApplicationsCurrenciesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']['currencies']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ExpenseApplicationsCurrenciesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ExpenseApplicationsCurrenciesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApi1ExpenseApplicationsCurrenciesIdMutationKey() {
  return ['api', '/api/1/expense_applications/currencies/{id}', 'PUT'] as const
}

export function getPutApi1ExpenseApplicationsCurrenciesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['expense_applications']['currencies']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1ExpenseApplicationsCurrenciesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].expense_applications
        .currencies(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1ExpenseApplicationsCurrenciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']['currencies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['put']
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
  const mutationDefaults = getPutApi1ExpenseApplicationsCurrenciesIdMutationOptions<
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

export function getDeleteApi1ExpenseApplicationsCurrenciesIdMutationKey() {
  return ['api', '/api/1/expense_applications/currencies/{id}', 'DELETE'] as const
}

export function getDeleteApi1ExpenseApplicationsCurrenciesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['expense_applications']['currencies']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1ExpenseApplicationsCurrenciesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].expense_applications
        .currencies(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1ExpenseApplicationsCurrenciesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']['currencies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['delete']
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
  const mutationDefaults = getDeleteApi1ExpenseApplicationsCurrenciesIdMutationOptions<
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

export function getApi1ExpenseApplicationsFormQueryKey(
  options: Parameters<(typeof client.api)['1']['expense_applications']['form']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/expense_applications/form', keyArgs] as const
}

export function getApi1ExpenseApplicationsFormQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['expense_applications']['form']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ExpenseApplicationsFormQueryKey>
  >({
    queryKey: getApi1ExpenseApplicationsFormQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].expense_applications.form.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ExpenseApplicationsForm<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ExpenseApplicationsFormQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['expense_applications']['form']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ExpenseApplicationsFormQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ExpenseApplicationsForm<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ExpenseApplicationsFormQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['expense_applications']['form']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ExpenseApplicationsFormQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApi1ExpenseApplicationsFormMutationKey() {
  return ['api', '/api/1/expense_applications/form', 'PUT'] as const
}

export function getPutApi1ExpenseApplicationsFormMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['expense_applications']['form']['put']>[0]
      options?: Parameters<(typeof client.api)['1']['expense_applications']['form']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1ExpenseApplicationsFormMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].expense_applications.form.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1ExpenseApplicationsForm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['expense_applications']['form']['put']>[0]
          options?: Parameters<(typeof client.api)['1']['expense_applications']['form']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1ExpenseApplicationsFormMutationOptions<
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

export function getPostApi1ExpenseApplicationsAmountCalculationsMutationKey() {
  return ['api', '/api/1/expense_applications/amount_calculations', 'POST'] as const
}

export function getPostApi1ExpenseApplicationsAmountCalculationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_applications']['amount_calculations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api)['1']['expense_applications']['amount_calculations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.api)['1']['expense_applications']['amount_calculations']['post']
      >[0]
      options?: Parameters<
        (typeof client.api)['1']['expense_applications']['amount_calculations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1ExpenseApplicationsAmountCalculationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].expense_applications.amount_calculations.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1ExpenseApplicationsAmountCalculations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_applications']['amount_calculations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api)['1']['expense_applications']['amount_calculations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.api)['1']['expense_applications']['amount_calculations']['post']
          >[0]
          options?: Parameters<
            (typeof client.api)['1']['expense_applications']['amount_calculations']['post']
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
  const mutationDefaults = getPostApi1ExpenseApplicationsAmountCalculationsMutationOptions<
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

export function getApi1ExpenseApplicationLineTemplatesQueryKey(
  options: Parameters<(typeof client.api)['1']['expense_application_line_templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/expense_application_line_templates', keyArgs] as const
}

export function getApi1ExpenseApplicationLineTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['expense_application_line_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_application_line_templates']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['expense_application_line_templates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_application_line_templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ExpenseApplicationLineTemplatesQueryKey>
  >({
    queryKey: getApi1ExpenseApplicationLineTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].expense_application_line_templates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ExpenseApplicationLineTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['expense_application_line_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_application_line_templates']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['1']['expense_application_line_templates']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ExpenseApplicationLineTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['expense_application_line_templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ExpenseApplicationLineTemplatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ExpenseApplicationLineTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['expense_application_line_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_application_line_templates']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['1']['expense_application_line_templates']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ExpenseApplicationLineTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['expense_application_line_templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ExpenseApplicationLineTemplatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi1ExpenseApplicationLineTemplatesMutationKey() {
  return ['api', '/api/1/expense_application_line_templates', 'POST'] as const
}

export function getPostApi1ExpenseApplicationLineTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_application_line_templates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_application_line_templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['expense_application_line_templates']['post']>[0]
      options?: Parameters<
        (typeof client.api)['1']['expense_application_line_templates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1ExpenseApplicationLineTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].expense_application_line_templates.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1ExpenseApplicationLineTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_application_line_templates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['1']['expense_application_line_templates']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.api)['1']['expense_application_line_templates']['post']
          >[0]
          options?: Parameters<
            (typeof client.api)['1']['expense_application_line_templates']['post']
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
  const mutationDefaults = getPostApi1ExpenseApplicationLineTemplatesMutationOptions<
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

export function getApi1ExpenseApplicationLineTemplatesIdQueryKey(
  params: Parameters<(typeof client.api)['1']['expense_application_line_templates']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/expense_application_line_templates/{id}', params, keyArgs] as const
}

export function getApi1ExpenseApplicationLineTemplatesIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_application_line_templates']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ExpenseApplicationLineTemplatesIdQueryKey>
  >({
    queryKey: getApi1ExpenseApplicationLineTemplatesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .expense_application_line_templates(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ExpenseApplicationLineTemplatesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_application_line_templates']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ExpenseApplicationLineTemplatesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ExpenseApplicationLineTemplatesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ExpenseApplicationLineTemplatesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_application_line_templates']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ExpenseApplicationLineTemplatesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ExpenseApplicationLineTemplatesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApi1ExpenseApplicationLineTemplatesIdMutationKey() {
  return ['api', '/api/1/expense_application_line_templates/{id}', 'PUT'] as const
}

export function getPutApi1ExpenseApplicationLineTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['expense_application_line_templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1ExpenseApplicationLineTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .expense_application_line_templates(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1ExpenseApplicationLineTemplatesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['expense_application_line_templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['put']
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
  const mutationDefaults = getPutApi1ExpenseApplicationLineTemplatesIdMutationOptions<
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

export function getDeleteApi1ExpenseApplicationLineTemplatesIdMutationKey() {
  return ['api', '/api/1/expense_application_line_templates/{id}', 'DELETE'] as const
}

export function getDeleteApi1ExpenseApplicationLineTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['expense_application_line_templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1ExpenseApplicationLineTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .expense_application_line_templates(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1ExpenseApplicationLineTemplatesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['expense_application_line_templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['delete']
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
  const mutationDefaults = getDeleteApi1ExpenseApplicationLineTemplatesIdMutationOptions<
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

export function getApi1PaymentRequestsQueryKey(
  options: Parameters<(typeof client.api)['1']['payment_requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/payment_requests', keyArgs] as const
}

export function getApi1PaymentRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['payment_requests']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1PaymentRequestsQueryKey>
  >({
    queryKey: getApi1PaymentRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].payment_requests.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1PaymentRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1PaymentRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['payment_requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1PaymentRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1PaymentRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1PaymentRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['payment_requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1PaymentRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApi1PaymentRequestsMutationKey() {
  return ['api', '/api/1/payment_requests', 'POST'] as const
}

export function getPostApi1PaymentRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['payment_requests']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['payment_requests']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1PaymentRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].payment_requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1PaymentRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['payment_requests']['post']>[0]
          options?: Parameters<(typeof client.api)['1']['payment_requests']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1PaymentRequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1PaymentRequestsIdQueryKey(
  params: Parameters<(typeof client.api)['1']['payment_requests']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/payment_requests/{id}', params, keyArgs] as const
}

export function getApi1PaymentRequestsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['payment_requests']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1PaymentRequestsIdQueryKey>
  >({
    queryKey: getApi1PaymentRequestsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .payment_requests(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1PaymentRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['payment_requests']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1PaymentRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1PaymentRequestsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1PaymentRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['payment_requests']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1PaymentRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1PaymentRequestsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApi1PaymentRequestsIdMutationKey() {
  return ['api', '/api/1/payment_requests/{id}', 'PUT'] as const
}

export function getPutApi1PaymentRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['payment_requests']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1PaymentRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].payment_requests(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1PaymentRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['payment_requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1PaymentRequestsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApi1PaymentRequestsIdMutationKey() {
  return ['api', '/api/1/payment_requests/{id}', 'DELETE'] as const
}

export function getDeleteApi1PaymentRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['payment_requests']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1PaymentRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].payment_requests(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1PaymentRequestsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['payment_requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApi1PaymentRequestsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApi1PaymentRequestsIdActionsMutationKey() {
  return ['api', '/api/1/payment_requests/{id}/actions', 'POST'] as const
}

export function getPostApi1PaymentRequestsIdActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['actions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['payment_requests']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['actions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api)['1']['payment_requests']>['actions']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['1']['payment_requests']>['actions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1PaymentRequestsIdActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .payment_requests(params)
        .actions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1PaymentRequestsIdActions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['actions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['payment_requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['actions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api)['1']['payment_requests']>['actions']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['1']['payment_requests']>['actions']['post']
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
  const mutationDefaults = getPostApi1PaymentRequestsIdActionsMutationOptions<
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

export function getApi1ApprovalRequestsQueryKey(
  options: Parameters<(typeof client.api)['1']['approval_requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/approval_requests', keyArgs] as const
}

export function getApi1ApprovalRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['approval_requests']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ApprovalRequestsQueryKey>
  >({
    queryKey: getApi1ApprovalRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].approval_requests.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ApprovalRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ApprovalRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['approval_requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1ApprovalRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1ApprovalRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ApprovalRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['approval_requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1ApprovalRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApi1ApprovalRequestsMutationKey() {
  return ['api', '/api/1/approval_requests', 'POST'] as const
}

export function getPostApi1ApprovalRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['approval_requests']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['approval_requests']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1ApprovalRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].approval_requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1ApprovalRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['approval_requests']['post']>[0]
          options?: Parameters<(typeof client.api)['1']['approval_requests']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1ApprovalRequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1ApprovalRequestsIdQueryKey(
  params: Parameters<(typeof client.api)['1']['approval_requests']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/approval_requests/{id}', params, keyArgs] as const
}

export function getApi1ApprovalRequestsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['approval_requests']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ApprovalRequestsIdQueryKey>
  >({
    queryKey: getApi1ApprovalRequestsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .approval_requests(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ApprovalRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['approval_requests']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ApprovalRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ApprovalRequestsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ApprovalRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['approval_requests']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ApprovalRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ApprovalRequestsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApi1ApprovalRequestsIdMutationKey() {
  return ['api', '/api/1/approval_requests/{id}', 'PUT'] as const
}

export function getPutApi1ApprovalRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['approval_requests']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1ApprovalRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].approval_requests(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1ApprovalRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['approval_requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1ApprovalRequestsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApi1ApprovalRequestsIdMutationKey() {
  return ['api', '/api/1/approval_requests/{id}', 'DELETE'] as const
}

export function getDeleteApi1ApprovalRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['approval_requests']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1ApprovalRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].approval_requests(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1ApprovalRequestsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['approval_requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['delete']>[0]
          options: Parameters<
            ReturnType<(typeof client.api)['1']['approval_requests']>['delete']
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
  const mutationDefaults = getDeleteApi1ApprovalRequestsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApi1ApprovalRequestsIdActionsMutationKey() {
  return ['api', '/api/1/approval_requests/{id}/actions', 'POST'] as const
}

export function getPostApi1ApprovalRequestsIdActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['actions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['approval_requests']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['actions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api)['1']['approval_requests']>['actions']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['1']['approval_requests']>['actions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1ApprovalRequestsIdActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .approval_requests(params)
        .actions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1ApprovalRequestsIdActions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['actions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['approval_requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['actions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api)['1']['approval_requests']>['actions']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['1']['approval_requests']>['actions']['post']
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
  const mutationDefaults = getPostApi1ApprovalRequestsIdActionsMutationOptions<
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

export function getApi1ApprovalRequestsFormsQueryKey(
  options: Parameters<(typeof client.api)['1']['approval_requests']['forms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/approval_requests/forms', keyArgs] as const
}

export function getApi1ApprovalRequestsFormsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['forms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['forms']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['approval_requests']['forms']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['forms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ApprovalRequestsFormsQueryKey>
  >({
    queryKey: getApi1ApprovalRequestsFormsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].approval_requests.forms.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ApprovalRequestsForms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['forms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['forms']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['forms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ApprovalRequestsFormsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['approval_requests']['forms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1ApprovalRequestsFormsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1ApprovalRequestsForms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['forms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['forms']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['forms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ApprovalRequestsFormsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['approval_requests']['forms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1ApprovalRequestsFormsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1ApprovalRequestsFormsIdQueryKey(
  params: Parameters<(typeof client.api)['1']['approval_requests']['forms']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/approval_requests/forms/{id}', params, keyArgs] as const
}

export function getApi1ApprovalRequestsFormsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['approval_requests']['forms']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ApprovalRequestsFormsIdQueryKey>
  >({
    queryKey: getApi1ApprovalRequestsFormsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].approval_requests
        .forms(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ApprovalRequestsFormsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['approval_requests']['forms']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ApprovalRequestsFormsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ApprovalRequestsFormsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ApprovalRequestsFormsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['approval_requests']['forms']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ApprovalRequestsFormsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ApprovalRequestsFormsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi1PurchaseRequestsQueryKey(
  options: Parameters<(typeof client.api)['1']['purchase_requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/purchase_requests', keyArgs] as const
}

export function getApi1PurchaseRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['purchase_requests']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1PurchaseRequestsQueryKey>
  >({
    queryKey: getApi1PurchaseRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].purchase_requests.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1PurchaseRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1PurchaseRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['purchase_requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1PurchaseRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1PurchaseRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1PurchaseRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['purchase_requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1PurchaseRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApi1PurchaseRequestsMutationKey() {
  return ['api', '/api/1/purchase_requests', 'POST'] as const
}

export function getPostApi1PurchaseRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['purchase_requests']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['purchase_requests']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1PurchaseRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].purchase_requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1PurchaseRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['purchase_requests']['post']>[0]
          options?: Parameters<(typeof client.api)['1']['purchase_requests']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1PurchaseRequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1PurchaseRequestsIdQueryKey(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/purchase_requests/{id}', params, keyArgs] as const
}

export function getApi1PurchaseRequestsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1PurchaseRequestsIdQueryKey>
  >({
    queryKey: getApi1PurchaseRequestsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .purchase_requests(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1PurchaseRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1PurchaseRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1PurchaseRequestsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1PurchaseRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1PurchaseRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1PurchaseRequestsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApi1PurchaseRequestsIdMutationKey() {
  return ['api', '/api/1/purchase_requests/{id}', 'PUT'] as const
}

export function getPutApi1PurchaseRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['purchase_requests']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1PurchaseRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].purchase_requests(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1PurchaseRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1PurchaseRequestsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApi1PurchaseRequestsIdMutationKey() {
  return ['api', '/api/1/purchase_requests/{id}', 'DELETE'] as const
}

export function getDeleteApi1PurchaseRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['purchase_requests']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1PurchaseRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].purchase_requests(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1PurchaseRequestsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['delete']>[0]
          options: Parameters<
            ReturnType<(typeof client.api)['1']['purchase_requests']>['delete']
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
  const mutationDefaults = getDeleteApi1PurchaseRequestsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApi1PurchaseRequestsFormsQueryKey(
  options: Parameters<(typeof client.api)['1']['purchase_requests']['forms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/purchase_requests/forms', keyArgs] as const
}

export function getApi1PurchaseRequestsFormsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['purchase_requests']['forms']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1PurchaseRequestsFormsQueryKey>
  >({
    queryKey: getApi1PurchaseRequestsFormsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].purchase_requests.forms.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1PurchaseRequestsForms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1PurchaseRequestsFormsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['purchase_requests']['forms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1PurchaseRequestsFormsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1PurchaseRequestsForms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1PurchaseRequestsFormsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['purchase_requests']['forms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1PurchaseRequestsFormsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1PurchaseRequestsFormsIdQueryKey(
  params: Parameters<(typeof client.api)['1']['purchase_requests']['forms']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/purchase_requests/forms/{id}', params, keyArgs] as const
}

export function getApi1PurchaseRequestsFormsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']['forms']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1PurchaseRequestsFormsIdQueryKey>
  >({
    queryKey: getApi1PurchaseRequestsFormsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].purchase_requests
        .forms(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1PurchaseRequestsFormsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']['forms']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1PurchaseRequestsFormsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1PurchaseRequestsFormsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1PurchaseRequestsFormsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']['forms']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1PurchaseRequestsFormsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1PurchaseRequestsFormsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi1PurchaseRequestsIdActionsMutationKey() {
  return ['api', '/api/1/purchase_requests/{id}/actions', 'POST'] as const
}

export function getPostApi1PurchaseRequestsIdActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['actions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['purchase_requests']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['actions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api)['1']['purchase_requests']>['actions']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['1']['purchase_requests']>['actions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1PurchaseRequestsIdActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .purchase_requests(params)
        .actions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1PurchaseRequestsIdActions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['actions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['actions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api)['1']['purchase_requests']>['actions']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['1']['purchase_requests']>['actions']['post']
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
  const mutationDefaults = getPostApi1PurchaseRequestsIdActionsMutationOptions<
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

export function getApi1PurchaseRequestsPurchaseRequestIdPurchaseBudgetQueryKey(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/1/purchase_requests/{purchase_request_id}/purchase_budget',
    params,
    keyArgs,
  ] as const
}

export function getApi1PurchaseRequestsPurchaseRequestIdPurchaseBudgetQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1PurchaseRequestsPurchaseRequestIdPurchaseBudgetQueryKey>
  >({
    queryKey: getApi1PurchaseRequestsPurchaseRequestIdPurchaseBudgetQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .purchase_requests(params)
        .purchase_budget.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1PurchaseRequestsPurchaseRequestIdPurchaseBudget<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1PurchaseRequestsPurchaseRequestIdPurchaseBudgetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1PurchaseRequestsPurchaseRequestIdPurchaseBudgetQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1PurchaseRequestsPurchaseRequestIdPurchaseBudget<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1PurchaseRequestsPurchaseRequestIdPurchaseBudgetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1PurchaseRequestsPurchaseRequestIdPurchaseBudgetQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi1ApprovalFlowRoutesQueryKey(
  options: Parameters<(typeof client.api)['1']['approval_flow_routes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/approval_flow_routes', keyArgs] as const
}

export function getApi1ApprovalFlowRoutesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['approval_flow_routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['approval_flow_routes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['approval_flow_routes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['approval_flow_routes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ApprovalFlowRoutesQueryKey>
  >({
    queryKey: getApi1ApprovalFlowRoutesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].approval_flow_routes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ApprovalFlowRoutes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['approval_flow_routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['approval_flow_routes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['approval_flow_routes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ApprovalFlowRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['approval_flow_routes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1ApprovalFlowRoutesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1ApprovalFlowRoutes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['approval_flow_routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['approval_flow_routes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['approval_flow_routes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ApprovalFlowRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['approval_flow_routes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1ApprovalFlowRoutesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi1ApprovalFlowRoutesIdQueryKey(
  params: Parameters<(typeof client.api)['1']['approval_flow_routes']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/approval_flow_routes/{id}', params, keyArgs] as const
}

export function getApi1ApprovalFlowRoutesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['approval_flow_routes']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1ApprovalFlowRoutesIdQueryKey>
  >({
    queryKey: getApi1ApprovalFlowRoutesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .approval_flow_routes(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1ApprovalFlowRoutesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['approval_flow_routes']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ApprovalFlowRoutesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1ApprovalFlowRoutesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1ApprovalFlowRoutesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['approval_flow_routes']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1ApprovalFlowRoutesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1ApprovalFlowRoutesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi1SegmentsSegmentIdTagsQueryKey(
  params: Parameters<(typeof client.api)['1']['segments']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/segments/{segment_id}/tags', params, keyArgs] as const
}

export function getApi1SegmentsSegmentIdTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['segments']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1SegmentsSegmentIdTagsQueryKey>
  >({
    queryKey: getApi1SegmentsSegmentIdTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .segments(params)
        .tags.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1SegmentsSegmentIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['segments']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1SegmentsSegmentIdTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApi1SegmentsSegmentIdTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi1SegmentsSegmentIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['segments']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1SegmentsSegmentIdTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApi1SegmentsSegmentIdTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi1SegmentsSegmentIdTagsMutationKey() {
  return ['api', '/api/1/segments/{segment_id}/tags', 'POST'] as const
}

export function getPostApi1SegmentsSegmentIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['segments']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1SegmentsSegmentIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].segments(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1SegmentsSegmentIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['segments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']['post']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1SegmentsSegmentIdTagsMutationOptions<TError, TOnMutateResult>(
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

export function getPutApi1SegmentsSegmentIdTagsIdMutationKey() {
  return ['api', '/api/1/segments/{segment_id}/tags/{id}', 'PUT'] as const
}

export function getPutApi1SegmentsSegmentIdTagsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['segments']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1SegmentsSegmentIdTagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .segments(params)
        .tags(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1SegmentsSegmentIdTagsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['segments']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['put']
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
  const mutationDefaults = getPutApi1SegmentsSegmentIdTagsIdMutationOptions<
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

export function getDeleteApi1SegmentsSegmentIdTagsIdMutationKey() {
  return ['api', '/api/1/segments/{segment_id}/tags/{id}', 'DELETE'] as const
}

export function getDeleteApi1SegmentsSegmentIdTagsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['segments']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1SegmentsSegmentIdTagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .segments(params)
        .tags(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1SegmentsSegmentIdTagsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['segments']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['delete']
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
  const mutationDefaults = getDeleteApi1SegmentsSegmentIdTagsIdMutationOptions<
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

export function getPutApi1SegmentsSegmentIdTagsCodeUpsertMutationKey() {
  return ['api', '/api/1/segments/{segment_id}/tags/code/upsert', 'PUT'] as const
}

export function getPutApi1SegmentsSegmentIdTagsCodeUpsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['code']['upsert']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['segments']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api)['1']['segments']>['tags']['code']['upsert']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api)['1']['segments']>['tags']['code']['upsert']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['1']['segments']>['tags']['code']['upsert']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1SegmentsSegmentIdTagsCodeUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1']
        .segments(params)
        .tags.code.upsert.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1SegmentsSegmentIdTagsCodeUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['code']['upsert']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['segments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['1']['segments']>['tags']['code']['upsert']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api)['1']['segments']>['tags']['code']['upsert']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['1']['segments']>['tags']['code']['upsert']['put']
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
  const mutationDefaults = getPutApi1SegmentsSegmentIdTagsCodeUpsertMutationOptions<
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

export function getApi1FixedAssetsQueryKey(
  options: Parameters<(typeof client.api)['1']['fixed_assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/fixed_assets', keyArgs] as const
}

export function getApi1FixedAssetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['fixed_assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['fixed_assets']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['fixed_assets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['fixed_assets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1FixedAssetsQueryKey>
  >({
    queryKey: getApi1FixedAssetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].fixed_assets.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1FixedAssets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['fixed_assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['fixed_assets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['fixed_assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1FixedAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['fixed_assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1FixedAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1FixedAssets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['fixed_assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['fixed_assets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['fixed_assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1FixedAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['fixed_assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1FixedAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApi1AccountGroupsMutationKey() {
  return ['api', '/api/1/account_groups', 'POST'] as const
}

export function getPostApi1AccountGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['account_groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['account_groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['account_groups']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['account_groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1AccountGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].account_groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1AccountGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['account_groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['account_groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['account_groups']['post']>[0]
          options?: Parameters<(typeof client.api)['1']['account_groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1AccountGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1UserMatchersQueryKey(
  options: Parameters<(typeof client.api)['1']['user_matchers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/user_matchers', keyArgs] as const
}

export function getApi1UserMatchersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['1']['user_matchers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1UserMatchersQueryKey>
  >({
    queryKey: getApi1UserMatchersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1'].user_matchers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi1UserMatchers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1UserMatchersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['user_matchers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1UserMatchersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1UserMatchers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1UserMatchersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['1']['user_matchers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1UserMatchersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApi1UserMatchersMutationKey() {
  return ['api', '/api/1/user_matchers', 'POST'] as const
}

export function getPostApi1UserMatchersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['user_matchers']['post']>[0]
      options: Parameters<(typeof client.api)['1']['user_matchers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1UserMatchersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].user_matchers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1UserMatchers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['user_matchers']['post']>[0]
          options: Parameters<(typeof client.api)['1']['user_matchers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1UserMatchersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi1UserMatchersIdQueryKey(
  params: Parameters<(typeof client.api)['1']['user_matchers']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/user_matchers/{id}', params, keyArgs] as const
}

export function getApi1UserMatchersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['user_matchers']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi1UserMatchersIdQueryKey>
  >({
    queryKey: getApi1UserMatchersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1']
        .user_matchers(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi1UserMatchersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['user_matchers']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1UserMatchersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApi1UserMatchersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi1UserMatchersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['user_matchers']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi1UserMatchersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApi1UserMatchersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApi1UserMatchersIdMutationKey() {
  return ['api', '/api/1/user_matchers/{id}', 'PUT'] as const
}

export function getPutApi1UserMatchersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['user_matchers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['put']>[0]
      options: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApi1UserMatchersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].user_matchers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApi1UserMatchersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['user_matchers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['put']>[0]
          options: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApi1UserMatchersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApi1UserMatchersIdMutationKey() {
  return ['api', '/api/1/user_matchers/{id}', 'DELETE'] as const
}

export function getDeleteApi1UserMatchersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['1']['user_matchers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApi1UserMatchersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].user_matchers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApi1UserMatchersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['1']['user_matchers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApi1UserMatchersIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApi1UserMatchersApplyMutationKey() {
  return ['api', '/api/1/user_matchers/apply', 'POST'] as const
}

export function getPostApi1UserMatchersApplyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['apply']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['apply']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1']['user_matchers']['apply']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['user_matchers']['apply']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi1UserMatchersApplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1'].user_matchers.apply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi1UserMatchersApply<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['apply']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['apply']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1']['user_matchers']['apply']['post']>[0]
          options?: Parameters<(typeof client.api)['1']['user_matchers']['apply']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi1UserMatchersApplyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
