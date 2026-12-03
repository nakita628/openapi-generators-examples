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

export function getOauthKey() {
  return ['oauth'] as const
}

export function getApiOembedQueryKey(options?: Parameters<typeof client.api.oembed.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/oembed', keyArgs] as const
}

export function getApiOembedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.oembed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.oembed.get>>['error'], null>,
>(options?: Parameters<typeof client.api.oembed.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.oembed.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiOembedQueryKey>
  >({
    queryKey: getApiOembedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.oembed.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiOembed<
  TData = Extract<Awaited<ReturnType<typeof client.api.oembed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.oembed.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.oembed.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiOembedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.oembed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiOembedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiOembed<
  TData = Extract<Awaited<ReturnType<typeof client.api.oembed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.oembed.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.oembed.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiOembedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.oembed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiOembedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiProofsQueryKey(options?: Parameters<typeof client.api.proofs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/proofs', keyArgs] as const
}

export function getApiProofsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.proofs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.proofs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.proofs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.proofs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiProofsQueryKey>
  >({
    queryKey: getApiProofsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.proofs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiProofs<
  TData = Extract<Awaited<ReturnType<typeof client.api.proofs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.proofs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.proofs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiProofsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.proofs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiProofsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProofs<
  TData = Extract<Awaited<ReturnType<typeof client.api.proofs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.proofs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.proofs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiProofsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.proofs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiProofsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1AccountsMutationKey() {
  return ['api', '/api/v1/accounts', 'POST'] as const
}

export function getPostApiV1AccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.accounts.post>[0]
      options?: Parameters<typeof client.api.v1.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.accounts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.accounts.post>[0]
          options?: Parameters<typeof client.api.v1.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AccountsRelationshipsQueryKey(
  options: Parameters<typeof client.api.v1.accounts.relationships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/relationships', keyArgs] as const
}

export function getApiV1AccountsRelationshipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.accounts.relationships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.accounts.relationships.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.accounts.relationships.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.accounts.relationships.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsRelationshipsQueryKey>
  >({
    queryKey: getApiV1AccountsRelationshipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.accounts.relationships.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsRelationships<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.accounts.relationships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.accounts.relationships.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.accounts.relationships.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsRelationshipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.accounts.relationships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1AccountsRelationshipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsRelationships<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.accounts.relationships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.accounts.relationships.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.accounts.relationships.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsRelationshipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.accounts.relationships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1AccountsRelationshipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1AccountsSearchQueryKey(
  options: Parameters<typeof client.api.v1.accounts.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/search', keyArgs] as const
}

export function getApiV1AccountsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.accounts.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.accounts.search.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.accounts.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.accounts.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsSearchQueryKey>
  >({
    queryKey: getApiV1AccountsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.accounts.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.accounts.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.accounts.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.accounts.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.accounts.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1AccountsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.accounts.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.accounts.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.accounts.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.accounts.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1AccountsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchApiV1AccountsUpdateCredentialsMutationKey() {
  return ['api', '/api/v1/accounts/update_credentials', 'PATCH'] as const
}

export function getPatchApiV1AccountsUpdateCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.accounts.update_credentials.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.accounts.update_credentials.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.accounts.update_credentials.patch>[0]
      options?: Parameters<typeof client.api.v1.accounts.update_credentials.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsUpdateCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts.update_credentials.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsUpdateCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.accounts.update_credentials.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.accounts.update_credentials.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.accounts.update_credentials.patch>[0]
          options?: Parameters<typeof client.api.v1.accounts.update_credentials.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV1AccountsUpdateCredentialsMutationOptions<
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

export function getApiV1AccountsVerifyCredentialsQueryKey() {
  return ['api', '/api/v1/accounts/verify_credentials'] as const
}

export function getApiV1AccountsVerifyCredentialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.accounts.verify_credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.accounts.verify_credentials.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.accounts.verify_credentials.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.accounts.verify_credentials.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsVerifyCredentialsQueryKey>
  >({
    queryKey: getApiV1AccountsVerifyCredentialsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.accounts.verify_credentials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsVerifyCredentials<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.accounts.verify_credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.accounts.verify_credentials.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.accounts.verify_credentials.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsVerifyCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.accounts.verify_credentials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsVerifyCredentialsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsVerifyCredentials<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.accounts.verify_credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.accounts.verify_credentials.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.accounts.verify_credentials.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsVerifyCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.accounts.verify_credentials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsVerifyCredentialsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AccountsIdQueryKey(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return ['api', '/api/v1/accounts/{id}', params] as const
}

export function getApiV1AccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsIdQueryKey>
  >({
    queryKey: getApiV1AccountsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AccountsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AccountsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1AccountsIdBlockMutationKey() {
  return ['api', '/api/v1/accounts/{id}/block', 'POST'] as const
}

export function getPostApiV1AccountsIdBlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['block']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.accounts>['block']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['block']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsIdBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).block.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsIdBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['block']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.accounts>['block']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['block']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsIdBlockMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1AccountsIdFeaturedTagsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{id}/featured_tags', params] as const
}

export function getApiV1AccountsIdFeaturedTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsIdFeaturedTagsQueryKey>
  >({
    queryKey: getApiV1AccountsIdFeaturedTagsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .featured_tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsIdFeaturedTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsIdFeaturedTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsIdFeaturedTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsIdFeaturedTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsIdFeaturedTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['featured_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsIdFeaturedTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsIdFollowMutationKey() {
  return ['api', '/api/v1/accounts/{id}/follow', 'POST'] as const
}

export function getPostApiV1AccountsIdFollowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['follow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['follow']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['follow']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['follow']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsIdFollowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).follow.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsIdFollow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['follow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['follow']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['follow']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['follow']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsIdFollowMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1AccountsIdFollowersQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{id}/followers', params, keyArgs] as const
}

export function getApiV1AccountsIdFollowersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['followers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsIdFollowersQueryKey>
  >({
    queryKey: getApiV1AccountsIdFollowersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .followers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsIdFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsIdFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsIdFollowersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsIdFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsIdFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsIdFollowersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AccountsIdFollowingQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['following']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{id}/following', params, keyArgs] as const
}

export function getApiV1AccountsIdFollowingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['following']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['following']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsIdFollowingQueryKey>
  >({
    queryKey: getApiV1AccountsIdFollowingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .following.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsIdFollowing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['following']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsIdFollowingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['following']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsIdFollowingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsIdFollowing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['following']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsIdFollowingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['following']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsIdFollowingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AccountsIdIdentityProofsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{id}/identity_proofs', params] as const
}

export function getApiV1AccountsIdIdentityProofsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsIdIdentityProofsQueryKey>
  >({
    queryKey: getApiV1AccountsIdIdentityProofsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .identity_proofs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsIdIdentityProofs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsIdIdentityProofsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsIdIdentityProofsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsIdIdentityProofs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsIdIdentityProofsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['identity_proofs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsIdIdentityProofsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AccountsIdListsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{id}/lists', params] as const
}

export function getApiV1AccountsIdListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['lists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsIdListsQueryKey>
  >({
    queryKey: getApiV1AccountsIdListsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsIdListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsIdListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsIdListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsIdListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsIdMuteMutationKey() {
  return ['api', '/api/v1/accounts/{id}/mute', 'POST'] as const
}

export function getPostApiV1AccountsIdMuteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['mute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['mute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['mute']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['mute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsIdMuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).mute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsIdMute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['mute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['mute']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['mute']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['mute']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsIdMuteMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1AccountsIdNoteMutationKey() {
  return ['api', '/api/v1/accounts/{id}/note', 'POST'] as const
}

export function getPostApiV1AccountsIdNoteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['note']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['note']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['note']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['note']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsIdNoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).note.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsIdNote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['note']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['note']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['note']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['note']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsIdNoteMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1AccountsIdPinMutationKey() {
  return ['api', '/api/v1/accounts/{id}/pin', 'POST'] as const
}

export function getPostApiV1AccountsIdPinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['pin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['pin']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.accounts>['pin']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['pin']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsIdPinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).pin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsIdPin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['pin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['pin']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.accounts>['pin']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['pin']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsIdPinMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AccountsIdStatusesQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{id}/statuses', params] as const
}

export function getApiV1AccountsIdStatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsIdStatusesQueryKey>
  >({
    queryKey: getApiV1AccountsIdStatusesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .statuses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsIdStatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsIdStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsIdStatusesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsIdStatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsIdStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['statuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsIdStatusesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsIdUnblockMutationKey() {
  return ['api', '/api/v1/accounts/{id}/unblock', 'POST'] as const
}

export function getPostApiV1AccountsIdUnblockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unblock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unblock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unblock']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unblock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsIdUnblockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).unblock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsIdUnblock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unblock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unblock']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unblock']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unblock']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsIdUnblockMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1AccountsIdUnfollowMutationKey() {
  return ['api', '/api/v1/accounts/{id}/unfollow', 'POST'] as const
}

export function getPostApiV1AccountsIdUnfollowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unfollow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unfollow']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unfollow']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unfollow']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsIdUnfollowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).unfollow.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsIdUnfollow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unfollow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unfollow']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unfollow']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unfollow']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsIdUnfollowMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1AccountsIdUnmuteMutationKey() {
  return ['api', '/api/v1/accounts/{id}/unmute', 'POST'] as const
}

export function getPostApiV1AccountsIdUnmuteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unmute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unmute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unmute']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unmute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsIdUnmuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).unmute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsIdUnmute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unmute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unmute']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unmute']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unmute']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsIdUnmuteMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1AccountsIdUnpinMutationKey() {
  return ['api', '/api/v1/accounts/{id}/unpin', 'POST'] as const
}

export function getPostApiV1AccountsIdUnpinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unpin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unpin']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unpin']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unpin']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsIdUnpinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).unpin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsIdUnpin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unpin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['unpin']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.accounts>['unpin']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['unpin']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsIdUnpinMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1AdminAccountsQueryKey(
  options?: Parameters<typeof client.api.v1.admin.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/admin/accounts', keyArgs] as const
}

export function getApiV1AdminAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.admin.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.admin.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.admin.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.admin.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AdminAccountsQueryKey>
  >({
    queryKey: getApiV1AdminAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.admin.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AdminAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.admin.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.admin.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.admin.accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AdminAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.admin.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AdminAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1AdminAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.admin.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.admin.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.admin.accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AdminAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.admin.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AdminAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1AdminAccountsIdQueryKey(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
) {
  return ['api', '/api/v1/admin/accounts/{id}', params] as const
}

export function getApiV1AdminAccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AdminAccountsIdQueryKey>
  >({
    queryKey: getApiV1AdminAccountsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.admin
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AdminAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AdminAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AdminAccountsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AdminAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AdminAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AdminAccountsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AdminAccountsIdActionMutationKey() {
  return ['api', '/api/v1/admin/accounts/{id}/action', 'POST'] as const
}

export function getPostApiV1AdminAccountsIdActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['action']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.admin.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['action']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['action']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['action']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AdminAccountsIdActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.admin.accounts(params).action.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AdminAccountsIdAction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['action']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['action']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['action']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['action']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AdminAccountsIdActionMutationOptions<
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

export function getPostApiV1AdminAccountsIdApproveMutationKey() {
  return ['api', '/api/v1/admin/accounts/{id}/approve', 'POST'] as const
}

export function getPostApiV1AdminAccountsIdApproveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['approve']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.admin.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['approve']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['approve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AdminAccountsIdApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.admin.accounts(params).approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AdminAccountsIdApprove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['approve']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['approve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['approve']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.admin.accounts>['approve']['post']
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
  const mutationDefaults = getPostApiV1AdminAccountsIdApproveMutationOptions<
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

export function getPostApiV1AdminAccountsIdEnableMutationKey() {
  return ['api', '/api/v1/admin/accounts/{id}/enable', 'POST'] as const
}

export function getPostApiV1AdminAccountsIdEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.admin.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['enable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AdminAccountsIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.admin.accounts(params).enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AdminAccountsIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['enable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['enable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['enable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AdminAccountsIdEnableMutationOptions<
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

export function getPostApiV1AdminAccountsIdRejectMutationKey() {
  return ['api', '/api/v1/admin/accounts/{id}/reject', 'POST'] as const
}

export function getPostApiV1AdminAccountsIdRejectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.admin.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['reject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['reject']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['reject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AdminAccountsIdRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.admin.accounts(params).reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AdminAccountsIdReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['reject']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['reject']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['reject']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AdminAccountsIdRejectMutationOptions<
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

export function getPostApiV1AdminAccountsIdUnsilenceMutationKey() {
  return ['api', '/api/v1/admin/accounts/{id}/unsilence', 'POST'] as const
}

export function getPostApiV1AdminAccountsIdUnsilenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['unsilence']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.admin.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['unsilence']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['unsilence']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['unsilence']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AdminAccountsIdUnsilenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.admin
        .accounts(params)
        .unsilence.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AdminAccountsIdUnsilence<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['unsilence']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['unsilence']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['unsilence']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.admin.accounts>['unsilence']['post']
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
  const mutationDefaults = getPostApiV1AdminAccountsIdUnsilenceMutationOptions<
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

export function getPostApiV1AdminAccountsIdUnsuspendMutationKey() {
  return ['api', '/api/v1/admin/accounts/{id}/unsuspend', 'POST'] as const
}

export function getPostApiV1AdminAccountsIdUnsuspendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['unsuspend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.admin.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['unsuspend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['unsuspend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['unsuspend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AdminAccountsIdUnsuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.admin
        .accounts(params)
        .unsuspend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AdminAccountsIdUnsuspend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['unsuspend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.admin.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.accounts>['unsuspend']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.admin.accounts>['unsuspend']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.admin.accounts>['unsuspend']['post']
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
  const mutationDefaults = getPostApiV1AdminAccountsIdUnsuspendMutationOptions<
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

export function getApiV1AdminReportsQueryKey(
  options?: Parameters<typeof client.api.v1.admin.reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/admin/reports', keyArgs] as const
}

export function getApiV1AdminReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.admin.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.admin.reports.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.admin.reports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.admin.reports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AdminReportsQueryKey>
  >({
    queryKey: getApiV1AdminReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.admin.reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AdminReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.admin.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.admin.reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.admin.reports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AdminReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.admin.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AdminReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1AdminReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.admin.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.admin.reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.admin.reports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AdminReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.admin.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AdminReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1AdminReportsIdQueryKey(
  params: Parameters<typeof client.api.v1.admin.reports>[0],
) {
  return ['api', '/api/v1/admin/reports/{id}', params] as const
}

export function getApiV1AdminReportsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.reports>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AdminReportsIdQueryKey>
  >({
    queryKey: getApiV1AdminReportsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.admin
        .reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AdminReportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.reports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AdminReportsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AdminReportsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AdminReportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.admin.reports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AdminReportsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AdminReportsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AdminReportsIdAssignToSelfMutationKey() {
  return ['api', '/api/v1/admin/reports/{id}/assign_to_self', 'POST'] as const
}

export function getPostApiV1AdminReportsIdAssignToSelfMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.admin.reports>['assign_to_self']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.admin.reports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['assign_to_self']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['assign_to_self']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.admin.reports>['assign_to_self']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AdminReportsIdAssignToSelfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.admin
        .reports(params)
        .assign_to_self.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AdminReportsIdAssignToSelf<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.admin.reports>['assign_to_self']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.admin.reports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.admin.reports>['assign_to_self']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.admin.reports>['assign_to_self']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.admin.reports>['assign_to_self']['post']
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
  const mutationDefaults = getPostApiV1AdminReportsIdAssignToSelfMutationOptions<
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

export function getPostApiV1AdminReportsIdReopenMutationKey() {
  return ['api', '/api/v1/admin/reports/{id}/reopen', 'POST'] as const
}

export function getPostApiV1AdminReportsIdReopenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['reopen']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.admin.reports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['reopen']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['reopen']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['reopen']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AdminReportsIdReopenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.admin.reports(params).reopen.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AdminReportsIdReopen<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['reopen']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.admin.reports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['reopen']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['reopen']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['reopen']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AdminReportsIdReopenMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1AdminReportsIdResolveMutationKey() {
  return ['api', '/api/v1/admin/reports/{id}/resolve', 'POST'] as const
}

export function getPostApiV1AdminReportsIdResolveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['resolve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.admin.reports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['resolve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['resolve']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['resolve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AdminReportsIdResolveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.admin.reports(params).resolve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AdminReportsIdResolve<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['resolve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.admin.reports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['resolve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['resolve']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['resolve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AdminReportsIdResolveMutationOptions<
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

export function getPostApiV1AdminReportsIdUnassignMutationKey() {
  return ['api', '/api/v1/admin/reports/{id}/unassign', 'POST'] as const
}

export function getPostApiV1AdminReportsIdUnassignMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.admin.reports>['unassign']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.admin.reports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['unassign']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['unassign']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['unassign']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AdminReportsIdUnassignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.admin.reports(params).unassign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AdminReportsIdUnassign<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.admin.reports>['unassign']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.admin.reports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.admin.reports>['unassign']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.admin.reports>['unassign']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.admin.reports>['unassign']['post']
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
  const mutationDefaults = getPostApiV1AdminReportsIdUnassignMutationOptions<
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

export function getApiV1AnnouncementsQueryKey(
  options?: Parameters<typeof client.api.v1.announcements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/announcements', keyArgs] as const
}

export function getApiV1AnnouncementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.announcements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.announcements.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.announcements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.announcements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AnnouncementsQueryKey>
  >({
    queryKey: getApiV1AnnouncementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.announcements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Announcements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.announcements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.announcements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.announcements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AnnouncementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.announcements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AnnouncementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Announcements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.announcements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.announcements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.announcements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AnnouncementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.announcements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AnnouncementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1AnnouncementsIdDismissMutationKey() {
  return ['api', '/api/v1/announcements/{id}/dismiss', 'POST'] as const
}

export function getPostApiV1AnnouncementsIdDismissMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.announcements>['dismiss']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.announcements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.announcements>['dismiss']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.announcements>['dismiss']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.announcements>['dismiss']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AnnouncementsIdDismissMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.announcements(params).dismiss.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AnnouncementsIdDismiss<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.announcements>['dismiss']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.announcements>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.announcements>['dismiss']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.announcements>['dismiss']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.announcements>['dismiss']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AnnouncementsIdDismissMutationOptions<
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

export function getPutApiV1AnnouncementsIdReactionsNameMutationKey() {
  return ['api', '/api/v1/announcements/{id}/reactions/{name}', 'PUT'] as const
}

export function getPutApiV1AnnouncementsIdReactionsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.announcements>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.announcements>['reactions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AnnouncementsIdReactionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .announcements(params)
        .reactions(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AnnouncementsIdReactionsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.announcements>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.announcements>['reactions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['put']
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
  const mutationDefaults = getPutApiV1AnnouncementsIdReactionsNameMutationOptions<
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

export function getDeleteApiV1AnnouncementsIdReactionsNameMutationKey() {
  return ['api', '/api/v1/announcements/{id}/reactions/{name}', 'DELETE'] as const
}

export function getDeleteApiV1AnnouncementsIdReactionsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.announcements>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.announcements>['reactions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AnnouncementsIdReactionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .announcements(params)
        .reactions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AnnouncementsIdReactionsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.announcements>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.announcements>['reactions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.announcements>['reactions']>['delete']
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
  const mutationDefaults = getDeleteApiV1AnnouncementsIdReactionsNameMutationOptions<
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

export function getPostApiV1AppsMutationKey() {
  return ['api', '/api/v1/apps', 'POST'] as const
}

export function getPostApiV1AppsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.apps.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.apps.post>[0]
      options?: Parameters<typeof client.api.v1.apps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.apps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Apps<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.apps.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.apps.post>[0]
          options?: Parameters<typeof client.api.v1.apps.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AppsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AppsVerifyCredentialsQueryKey() {
  return ['api', '/api/v1/apps/verify_credentials'] as const
}

export function getApiV1AppsVerifyCredentialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.apps.verify_credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.apps.verify_credentials.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.apps.verify_credentials.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.apps.verify_credentials.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppsVerifyCredentialsQueryKey>
  >({
    queryKey: getApiV1AppsVerifyCredentialsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.apps.verify_credentials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppsVerifyCredentials<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.apps.verify_credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.apps.verify_credentials.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.apps.verify_credentials.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppsVerifyCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.apps.verify_credentials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AppsVerifyCredentialsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1AppsVerifyCredentials<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.apps.verify_credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.apps.verify_credentials.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.apps.verify_credentials.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppsVerifyCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.apps.verify_credentials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AppsVerifyCredentialsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1BlocksQueryKey(options?: Parameters<typeof client.api.v1.blocks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/blocks', keyArgs] as const
}

export function getApiV1BlocksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.blocks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.blocks.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.blocks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.blocks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BlocksQueryKey>
  >({
    queryKey: getApiV1BlocksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.blocks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Blocks<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.blocks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.blocks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.blocks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.blocks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1BlocksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Blocks<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.blocks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.blocks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.blocks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.blocks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1BlocksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1BookmarksQueryKey(
  options?: Parameters<typeof client.api.v1.bookmarks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bookmarks', keyArgs] as const
}

export function getApiV1BookmarksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.bookmarks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bookmarks.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.bookmarks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.bookmarks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BookmarksQueryKey>
  >({
    queryKey: getApiV1BookmarksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.bookmarks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Bookmarks<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.bookmarks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bookmarks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.bookmarks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BookmarksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.bookmarks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1BookmarksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Bookmarks<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.bookmarks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bookmarks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.bookmarks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BookmarksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.bookmarks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1BookmarksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ConversationsQueryKey(
  options?: Parameters<typeof client.api.v1.conversations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/conversations', keyArgs] as const
}

export function getApiV1ConversationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.conversations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.conversations.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.conversations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.conversations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConversationsQueryKey>
  >({
    queryKey: getApiV1ConversationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.conversations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Conversations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.conversations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.conversations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.conversations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.conversations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ConversationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Conversations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.conversations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.conversations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.conversations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.conversations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ConversationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiV1ConversationsIdMutationKey() {
  return ['api', '/api/v1/conversations/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ConversationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.conversations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.conversations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.conversations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.conversations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ConversationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.conversations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ConversationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.conversations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.conversations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.conversations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.conversations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1ConversationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1ConversationsIdReadMutationKey() {
  return ['api', '/api/v1/conversations/{id}/read', 'POST'] as const
}

export function getPostApiV1ConversationsIdReadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.conversations>['read']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.conversations>['read']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.conversations>['read']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.conversations>['read']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ConversationsIdReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.conversations(params).read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ConversationsIdRead<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.conversations>['read']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.conversations>['read']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.conversations>['read']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.conversations>['read']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ConversationsIdReadMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1CustomEmojisQueryKey() {
  return ['api', '/api/v1/custom_emojis'] as const
}

export function getApiV1CustomEmojisQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.custom_emojis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.custom_emojis.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.custom_emojis.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.custom_emojis.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CustomEmojisQueryKey>
  >({
    queryKey: getApiV1CustomEmojisQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.custom_emojis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CustomEmojis<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.custom_emojis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.custom_emojis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.custom_emojis.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CustomEmojisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.custom_emojis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1CustomEmojisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1CustomEmojis<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.custom_emojis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.custom_emojis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.custom_emojis.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CustomEmojisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.custom_emojis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1CustomEmojisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1DirectoryQueryKey(
  options?: Parameters<typeof client.api.v1.directory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/directory', keyArgs] as const
}

export function getApiV1DirectoryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.directory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.directory.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.directory.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.directory.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DirectoryQueryKey>
  >({
    queryKey: getApiV1DirectoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.directory.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Directory<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.directory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.directory.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.directory.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DirectoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.directory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1DirectoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Directory<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.directory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.directory.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.directory.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DirectoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.directory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1DirectoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1DomainBlocksQueryKey(
  options?: Parameters<typeof client.api.v1.domain_blocks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/domain_blocks', keyArgs] as const
}

export function getApiV1DomainBlocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.domain_blocks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.domain_blocks.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.domain_blocks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.domain_blocks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DomainBlocksQueryKey>
  >({
    queryKey: getApiV1DomainBlocksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.domain_blocks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1DomainBlocks<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.domain_blocks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.domain_blocks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.domain_blocks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DomainBlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.domain_blocks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1DomainBlocksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1DomainBlocks<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.domain_blocks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.domain_blocks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.domain_blocks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DomainBlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.domain_blocks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1DomainBlocksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1DomainBlocksMutationKey() {
  return ['api', '/api/v1/domain_blocks', 'POST'] as const
}

export function getPostApiV1DomainBlocksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.domain_blocks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.domain_blocks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.domain_blocks.post>[0]
      options?: Parameters<typeof client.api.v1.domain_blocks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DomainBlocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.domain_blocks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1DomainBlocks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.domain_blocks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.domain_blocks.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.domain_blocks.post>[0]
          options?: Parameters<typeof client.api.v1.domain_blocks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1DomainBlocksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1DomainBlocksMutationKey() {
  return ['api', '/api/v1/domain_blocks', 'DELETE'] as const
}

export function getDeleteApiV1DomainBlocksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.domain_blocks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.domain_blocks.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.domain_blocks.delete>[0]
      options: Parameters<typeof client.api.v1.domain_blocks.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DomainBlocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.domain_blocks.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1DomainBlocks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.domain_blocks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.domain_blocks.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v1.domain_blocks.delete>[0]
          options: Parameters<typeof client.api.v1.domain_blocks.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1DomainBlocksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1EndorsementsQueryKey(
  options?: Parameters<typeof client.api.v1.endorsements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/endorsements', keyArgs] as const
}

export function getApiV1EndorsementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.endorsements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.endorsements.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.endorsements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.endorsements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EndorsementsQueryKey>
  >({
    queryKey: getApiV1EndorsementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.endorsements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Endorsements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.endorsements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.endorsements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.endorsements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EndorsementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.endorsements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1EndorsementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Endorsements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.endorsements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.endorsements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.endorsements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EndorsementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.endorsements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1EndorsementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1FavouritesQueryKey(
  options?: Parameters<typeof client.api.v1.favourites.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/favourites', keyArgs] as const
}

export function getApiV1FavouritesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.favourites.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.favourites.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.favourites.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.favourites.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1FavouritesQueryKey>
  >({
    queryKey: getApiV1FavouritesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.favourites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Favourites<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.favourites.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.favourites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.favourites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FavouritesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.favourites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1FavouritesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Favourites<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.favourites.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.favourites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.favourites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FavouritesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.favourites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1FavouritesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1FeaturedTagsQueryKey() {
  return ['api', '/api/v1/featured_tags'] as const
}

export function getApiV1FeaturedTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.featured_tags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.featured_tags.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.featured_tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.featured_tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1FeaturedTagsQueryKey>
  >({
    queryKey: getApiV1FeaturedTagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.featured_tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1FeaturedTags<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.featured_tags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.featured_tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.featured_tags.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FeaturedTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.featured_tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1FeaturedTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1FeaturedTags<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.featured_tags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.featured_tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.featured_tags.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FeaturedTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.featured_tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1FeaturedTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1FeaturedTagsMutationKey() {
  return ['api', '/api/v1/featured_tags', 'POST'] as const
}

export function getPostApiV1FeaturedTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.featured_tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.featured_tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.featured_tags.post>[0]
      options?: Parameters<typeof client.api.v1.featured_tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1FeaturedTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.featured_tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1FeaturedTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.featured_tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.featured_tags.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.featured_tags.post>[0]
          options?: Parameters<typeof client.api.v1.featured_tags.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1FeaturedTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1FeaturedTagsSuggestionsQueryKey() {
  return ['api', '/api/v1/featured_tags/suggestions'] as const
}

export function getApiV1FeaturedTagsSuggestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.featured_tags.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.featured_tags.suggestions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.featured_tags.suggestions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.featured_tags.suggestions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1FeaturedTagsSuggestionsQueryKey>
  >({
    queryKey: getApiV1FeaturedTagsSuggestionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.featured_tags.suggestions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1FeaturedTagsSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.featured_tags.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.featured_tags.suggestions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.featured_tags.suggestions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FeaturedTagsSuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.featured_tags.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1FeaturedTagsSuggestionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1FeaturedTagsSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.featured_tags.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.featured_tags.suggestions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.featured_tags.suggestions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FeaturedTagsSuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.featured_tags.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1FeaturedTagsSuggestionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1FeaturedTagsIdMutationKey() {
  return ['api', '/api/v1/featured_tags/{id}', 'DELETE'] as const
}

export function getDeleteApiV1FeaturedTagsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.featured_tags>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.featured_tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.featured_tags>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.featured_tags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.featured_tags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1FeaturedTagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.featured_tags(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1FeaturedTagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.featured_tags>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.featured_tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.featured_tags>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.featured_tags>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.featured_tags>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1FeaturedTagsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1FiltersQueryKey() {
  return ['api', '/api/v1/filters'] as const
}

export function getApiV1FiltersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.filters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.filters.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.filters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.filters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1FiltersQueryKey>
  >({
    queryKey: getApiV1FiltersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.filters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Filters<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.filters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.filters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.filters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.filters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1FiltersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Filters<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.filters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.filters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.filters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.filters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1FiltersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1FiltersMutationKey() {
  return ['api', '/api/v1/filters', 'POST'] as const
}

export function getPostApiV1FiltersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.filters.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.filters.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.filters.post>[0]
      options?: Parameters<typeof client.api.v1.filters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1FiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.filters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Filters<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.filters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.filters.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.filters.post>[0]
          options?: Parameters<typeof client.api.v1.filters.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1FiltersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1FiltersIdQueryKey(params: Parameters<typeof client.api.v1.filters>[0]) {
  return ['api', '/api/v1/filters/{id}', params] as const
}

export function getApiV1FiltersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.filters>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.filters>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1FiltersIdQueryKey>
  >({
    queryKey: getApiV1FiltersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .filters(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1FiltersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.filters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FiltersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.filters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1FiltersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1FiltersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.filters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FiltersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.filters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1FiltersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV1FiltersIdMutationKey() {
  return ['api', '/api/v1/filters/{id}', 'PUT'] as const
}

export function getPutApiV1FiltersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.filters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.filters>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.filters>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1FiltersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.filters(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1FiltersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.filters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.filters>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.filters>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1FiltersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1FiltersIdMutationKey() {
  return ['api', '/api/v1/filters/{id}', 'DELETE'] as const
}

export function getDeleteApiV1FiltersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.filters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.filters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.filters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1FiltersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.filters(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1FiltersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.filters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.filters>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.filters>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1FiltersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1FollowRequestsQueryKey(
  options?: Parameters<typeof client.api.v1.follow_requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/follow_requests', keyArgs] as const
}

export function getApiV1FollowRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.follow_requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.follow_requests.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.follow_requests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.follow_requests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1FollowRequestsQueryKey>
  >({
    queryKey: getApiV1FollowRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.follow_requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1FollowRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.follow_requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.follow_requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.follow_requests.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FollowRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.follow_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1FollowRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1FollowRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.follow_requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.follow_requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.follow_requests.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FollowRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.follow_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1FollowRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1FollowRequestsIdAuthorizeMutationKey() {
  return ['api', '/api/v1/follow_requests/{id}/authorize', 'POST'] as const
}

export function getPostApiV1FollowRequestsIdAuthorizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.follow_requests>['authorize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.follow_requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.follow_requests>['authorize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.follow_requests>['authorize']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.follow_requests>['authorize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1FollowRequestsIdAuthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .follow_requests(params)
        .authorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1FollowRequestsIdAuthorize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.follow_requests>['authorize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.follow_requests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.follow_requests>['authorize']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.follow_requests>['authorize']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.follow_requests>['authorize']['post']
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
  const mutationDefaults = getPostApiV1FollowRequestsIdAuthorizeMutationOptions<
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

export function getPostApiV1FollowRequestsIdRejectMutationKey() {
  return ['api', '/api/v1/follow_requests/{id}/reject', 'POST'] as const
}

export function getPostApiV1FollowRequestsIdRejectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.follow_requests>['reject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.follow_requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.follow_requests>['reject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.follow_requests>['reject']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.follow_requests>['reject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1FollowRequestsIdRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.follow_requests(params).reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1FollowRequestsIdReject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.follow_requests>['reject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.follow_requests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.follow_requests>['reject']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.follow_requests>['reject']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.follow_requests>['reject']['post']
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
  const mutationDefaults = getPostApiV1FollowRequestsIdRejectMutationOptions<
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

export function getApiV1InstanceQueryKey() {
  return ['api', '/api/v1/instance'] as const
}

export function getApiV1InstanceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.instance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.instance.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.instance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.instance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1InstanceQueryKey>
  >({
    queryKey: getApiV1InstanceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.instance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Instance<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.instance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.instance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.instance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1InstanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.instance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1InstanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Instance<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.instance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.instance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.instance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1InstanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.instance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1InstanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1InstanceActivityQueryKey() {
  return ['api', '/api/v1/instance/activity'] as const
}

export function getApiV1InstanceActivityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.instance.activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.instance.activity.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.instance.activity.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.instance.activity.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1InstanceActivityQueryKey>
  >({
    queryKey: getApiV1InstanceActivityQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.instance.activity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1InstanceActivity<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.instance.activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.instance.activity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.instance.activity.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1InstanceActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.instance.activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1InstanceActivityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1InstanceActivity<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.instance.activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.instance.activity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.instance.activity.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1InstanceActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.instance.activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1InstanceActivityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1InstancePeersQueryKey() {
  return ['api', '/api/v1/instance/peers'] as const
}

export function getApiV1InstancePeersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.instance.peers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.instance.peers.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.instance.peers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.instance.peers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1InstancePeersQueryKey>
  >({
    queryKey: getApiV1InstancePeersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.instance.peers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1InstancePeers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.instance.peers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.instance.peers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.instance.peers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1InstancePeersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.instance.peers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1InstancePeersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1InstancePeers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.instance.peers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.instance.peers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.instance.peers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1InstancePeersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.instance.peers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1InstancePeersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ListsQueryKey() {
  return ['api', '/api/v1/lists'] as const
}

export function getApiV1ListsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.lists.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.lists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.lists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ListsQueryKey>
  >({
    queryKey: getApiV1ListsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.lists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Lists<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.lists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.lists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Lists<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.lists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.lists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV1ListsMutationKey() {
  return ['api', '/api/v1/lists', 'PUT'] as const
}

export function getPutApiV1ListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.lists.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.lists.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.lists.put>[0]
      options?: Parameters<typeof client.api.v1.lists.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.lists.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1Lists<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.lists.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.lists.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.lists.put>[0]
          options?: Parameters<typeof client.api.v1.lists.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1ListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ListsMutationKey() {
  return ['api', '/api/v1/lists', 'POST'] as const
}

export function getPostApiV1ListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.lists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.lists.post>[0]
      options?: Parameters<typeof client.api.v1.lists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Lists<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.lists.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.lists.post>[0]
          options?: Parameters<typeof client.api.v1.lists.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1ListsMutationKey() {
  return ['api', '/api/v1/lists', 'DELETE'] as const
}

export function getDeleteApiV1ListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.lists.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.lists.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.lists.delete>[0]
      options?: Parameters<typeof client.api.v1.lists.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.lists.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1Lists<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.lists.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.lists.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v1.lists.delete>[0]
          options?: Parameters<typeof client.api.v1.lists.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1ListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ListsIdQueryKey(params: Parameters<typeof client.api.v1.lists>[0]) {
  return ['api', '/api/v1/lists/{id}', params] as const
}

export function getApiV1ListsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.lists>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.lists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ListsIdQueryKey>
  >({
    queryKey: getApiV1ListsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .lists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.lists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ListsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.lists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ListsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ListsIdAccountsQueryKey(
  params: Parameters<typeof client.api.v1.lists>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/lists/{id}/accounts', params, keyArgs] as const
}

export function getApiV1ListsIdAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.lists>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ListsIdAccountsQueryKey>
  >({
    queryKey: getApiV1ListsIdAccountsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .lists(params)
        .accounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ListsIdAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.lists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ListsIdAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ListsIdAccountsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ListsIdAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.lists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ListsIdAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ListsIdAccountsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1ListsIdAccountsMutationKey() {
  return ['api', '/api/v1/lists/{id}/accounts', 'POST'] as const
}

export function getPostApiV1ListsIdAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ListsIdAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.lists(params).accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ListsIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.lists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ListsIdAccountsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1ListsIdAccountsMutationKey() {
  return ['api', '/api/v1/lists/{id}/accounts', 'DELETE'] as const
}

export function getDeleteApiV1ListsIdAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ListsIdAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.lists(params).accounts.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ListsIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.lists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.lists>['accounts']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.v1.lists>['accounts']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1ListsIdAccountsMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1MarkersQueryKey(options: Parameters<typeof client.api.v1.markers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/markers', keyArgs] as const
}

export function getApiV1MarkersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.markers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.markers.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.markers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.markers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MarkersQueryKey>
  >({
    queryKey: getApiV1MarkersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.markers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Markers<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.markers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.markers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.markers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MarkersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.markers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1MarkersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Markers<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.markers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.markers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.markers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MarkersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.markers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1MarkersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1MarkersMutationKey() {
  return ['api', '/api/v1/markers', 'POST'] as const
}

export function getPostApiV1MarkersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.markers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.markers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.markers.post>[0]
      options?: Parameters<typeof client.api.v1.markers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MarkersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.markers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Markers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.markers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.markers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.markers.post>[0]
          options?: Parameters<typeof client.api.v1.markers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1MarkersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1MediaMutationKey() {
  return ['api', '/api/v1/media', 'POST'] as const
}

export function getPostApiV1MediaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.media.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.media.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.media.post>[0]
      options?: Parameters<typeof client.api.v1.media.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.media.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Media<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.media.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.media.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.media.post>[0]
          options?: Parameters<typeof client.api.v1.media.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1MediaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1MediaIdQueryKey(params: Parameters<typeof client.api.v1.media>[0]) {
  return ['api', '/api/v1/media/{id}', params] as const
}

export function getApiV1MediaIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.media>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.media>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MediaIdQueryKey>
  >({
    queryKey: getApiV1MediaIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .media(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MediaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.media>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MediaIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.media>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1MediaIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1MediaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.media>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MediaIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.media>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1MediaIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1MediaIdMutationKey() {
  return ['api', '/api/v1/media/{id}', 'POST'] as const
}

export function getPostApiV1MediaIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.media>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.media>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.media>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MediaIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.media(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1MediaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.media>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.media>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.media>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.media>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1MediaIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1MutesQueryKey(options?: Parameters<typeof client.api.v1.mutes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/mutes', keyArgs] as const
}

export function getApiV1MutesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.mutes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.mutes.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.mutes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.mutes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MutesQueryKey>
  >({
    queryKey: getApiV1MutesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.mutes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Mutes<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.mutes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.mutes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.mutes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.mutes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1MutesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Mutes<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.mutes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.mutes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.mutes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.mutes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1MutesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1NotificationsQueryKey(
  options?: Parameters<typeof client.api.v1.notifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/notifications', keyArgs] as const
}

export function getApiV1NotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notifications.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.notifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.notifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NotificationsQueryKey>
  >({
    queryKey: getApiV1NotificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Notifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.notifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1NotificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Notifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.notifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1NotificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1NotificationsClearMutationKey() {
  return ['api', '/api/v1/notifications/clear', 'POST'] as const
}

export function getPostApiV1NotificationsClearMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notifications.clear.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.notifications.clear.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.notifications.clear.post>[0]
      options?: Parameters<typeof client.api.v1.notifications.clear.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NotificationsClearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notifications.clear.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NotificationsClear<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notifications.clear.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.notifications.clear.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v1.notifications.clear.post>[0]
          options?: Parameters<typeof client.api.v1.notifications.clear.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1NotificationsClearMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NotificationsIdQueryKey(
  params: Parameters<typeof client.api.v1.notifications>[0],
) {
  return ['api', '/api/v1/notifications/{id}', params] as const
}

export function getApiV1NotificationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notifications>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.notifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NotificationsIdQueryKey>
  >({
    queryKey: getApiV1NotificationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .notifications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NotificationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notifications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NotificationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.notifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NotificationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NotificationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notifications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NotificationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.notifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NotificationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1NotificationsIdDismissMutationKey() {
  return ['api', '/api/v1/notifications/{id}/dismiss', 'POST'] as const
}

export function getPostApiV1NotificationsIdDismissMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['dismiss']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['dismiss']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.notifications>['dismiss']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.notifications>['dismiss']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NotificationsIdDismissMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notifications(params).dismiss.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NotificationsIdDismiss<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['dismiss']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.notifications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.notifications>['dismiss']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.notifications>['dismiss']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.notifications>['dismiss']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1NotificationsIdDismissMutationOptions<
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

export function getApiV1PollsIdQueryKey(params: Parameters<typeof client.api.v1.polls>[0]) {
  return ['api', '/api/v1/polls/{id}', params] as const
}

export function getApiV1PollsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.polls>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.polls>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PollsIdQueryKey>
  >({
    queryKey: getApiV1PollsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .polls(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PollsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.polls>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PollsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.polls>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1PollsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1PollsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.polls>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PollsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.polls>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1PollsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1PollsIdMutationKey() {
  return ['api', '/api/v1/polls/{id}', 'POST'] as const
}

export function getPostApiV1PollsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.polls>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.polls>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.polls>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PollsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.polls(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PollsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.polls>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.polls>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.polls>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.polls>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1PollsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PreferencesQueryKey() {
  return ['api', '/api/v1/preferences'] as const
}

export function getApiV1PreferencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.preferences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.preferences.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.preferences.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.preferences.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PreferencesQueryKey>
  >({
    queryKey: getApiV1PreferencesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.preferences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Preferences<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.preferences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.preferences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.preferences.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PreferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.preferences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1PreferencesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Preferences<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.preferences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.preferences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.preferences.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PreferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.preferences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1PreferencesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1PushSubscriptionQueryKey() {
  return ['api', '/api/v1/push/subscription'] as const
}

export function getApiV1PushSubscriptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.push.subscription.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.push.subscription.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.push.subscription.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.push.subscription.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PushSubscriptionQueryKey>
  >({
    queryKey: getApiV1PushSubscriptionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.push.subscription.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PushSubscription<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.push.subscription.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.push.subscription.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.push.subscription.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PushSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.push.subscription.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1PushSubscriptionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1PushSubscription<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.push.subscription.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.push.subscription.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.push.subscription.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PushSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.push.subscription.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1PushSubscriptionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV1PushSubscriptionMutationKey() {
  return ['api', '/api/v1/push/subscription', 'PUT'] as const
}

export function getPutApiV1PushSubscriptionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.push.subscription.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.push.subscription.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.push.subscription.put>[0]
      options?: Parameters<typeof client.api.v1.push.subscription.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1PushSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.push.subscription.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1PushSubscription<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.push.subscription.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.push.subscription.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.push.subscription.put>[0]
          options?: Parameters<typeof client.api.v1.push.subscription.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1PushSubscriptionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1PushSubscriptionMutationKey() {
  return ['api', '/api/v1/push/subscription', 'POST'] as const
}

export function getPostApiV1PushSubscriptionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.push.subscription.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.push.subscription.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.push.subscription.post>[0]
      options?: Parameters<typeof client.api.v1.push.subscription.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PushSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.push.subscription.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PushSubscription<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.push.subscription.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.push.subscription.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.push.subscription.post>[0]
          options?: Parameters<typeof client.api.v1.push.subscription.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1PushSubscriptionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1PushSubscriptionMutationKey() {
  return ['api', '/api/v1/push/subscription', 'DELETE'] as const
}

export function getDeleteApiV1PushSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.push.subscription.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.push.subscription.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.push.subscription.delete>[0]
      options?: Parameters<typeof client.api.v1.push.subscription.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1PushSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.push.subscription.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1PushSubscription<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.push.subscription.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.push.subscription.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v1.push.subscription.delete>[0]
          options?: Parameters<typeof client.api.v1.push.subscription.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1PushSubscriptionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsMutationKey() {
  return ['api', '/api/v1/reports', 'POST'] as const
}

export function getPostApiV1ReportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.reports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.post>[0]
      options?: Parameters<typeof client.api.v1.reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Reports<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.reports.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.reports.post>[0]
          options?: Parameters<typeof client.api.v1.reports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ReportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ScheduledStatusesQueryKey(
  options?: Parameters<typeof client.api.v1.scheduled_statuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/scheduled_statuses', keyArgs] as const
}

export function getApiV1ScheduledStatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.scheduled_statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.scheduled_statuses.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.scheduled_statuses.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.scheduled_statuses.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ScheduledStatusesQueryKey>
  >({
    queryKey: getApiV1ScheduledStatusesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.scheduled_statuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ScheduledStatuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.scheduled_statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.scheduled_statuses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.scheduled_statuses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ScheduledStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.scheduled_statuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ScheduledStatusesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ScheduledStatuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.scheduled_statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.scheduled_statuses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.scheduled_statuses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ScheduledStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.scheduled_statuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ScheduledStatusesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ScheduledStatusesIdQueryKey(
  params: Parameters<typeof client.api.v1.scheduled_statuses>[0],
) {
  return ['api', '/api/v1/scheduled_statuses/{id}', params] as const
}

export function getApiV1ScheduledStatusesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.scheduled_statuses>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ScheduledStatusesIdQueryKey>
  >({
    queryKey: getApiV1ScheduledStatusesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .scheduled_statuses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ScheduledStatusesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.scheduled_statuses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ScheduledStatusesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ScheduledStatusesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ScheduledStatusesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.scheduled_statuses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ScheduledStatusesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ScheduledStatusesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1ScheduledStatusesIdMutationKey() {
  return ['api', '/api/v1/scheduled_statuses/{id}', 'PUT'] as const
}

export function getPutApiV1ScheduledStatusesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.scheduled_statuses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ScheduledStatusesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.scheduled_statuses(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ScheduledStatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.scheduled_statuses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1ScheduledStatusesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1ScheduledStatusesIdMutationKey() {
  return ['api', '/api/v1/scheduled_statuses/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ScheduledStatusesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.scheduled_statuses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ScheduledStatusesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.scheduled_statuses(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ScheduledStatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.scheduled_statuses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.scheduled_statuses>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.scheduled_statuses>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1ScheduledStatusesIdMutationOptions<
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

export function getPostApiV1StatusesMutationKey() {
  return ['api', '/api/v1/statuses', 'POST'] as const
}

export function getPostApiV1StatusesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.statuses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.statuses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.statuses.post>[0]
      options?: Parameters<typeof client.api.v1.statuses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1StatusesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.statuses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Statuses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.statuses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.statuses.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.statuses.post>[0]
          options?: Parameters<typeof client.api.v1.statuses.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1StatusesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1StatusesIdQueryKey(params: Parameters<typeof client.api.v1.statuses>[0]) {
  return ['api', '/api/v1/statuses/{id}', params] as const
}

export function getApiV1StatusesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.statuses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1StatusesIdQueryKey>
  >({
    queryKey: getApiV1StatusesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .statuses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1StatusesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatusesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.statuses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1StatusesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1StatusesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatusesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.statuses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1StatusesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiV1StatusesIdMutationKey() {
  return ['api', '/api/v1/statuses/{id}', 'DELETE'] as const
}

export function getDeleteApiV1StatusesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.statuses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.statuses>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.statuses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1StatusesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.statuses(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1StatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.statuses>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.statuses>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1StatusesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1StatusesIdBookmarkMutationKey() {
  return ['api', '/api/v1/statuses/{id}/bookmark', 'POST'] as const
}

export function getPostApiV1StatusesIdBookmarkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['bookmark']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.statuses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['bookmark']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.statuses>['bookmark']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.statuses>['bookmark']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1StatusesIdBookmarkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.statuses(params).bookmark.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1StatusesIdBookmark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['bookmark']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['bookmark']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.statuses>['bookmark']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.statuses>['bookmark']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1StatusesIdBookmarkMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1StatusesIdContextQueryKey(
  params: Parameters<typeof client.api.v1.statuses>[0],
) {
  return ['api', '/api/v1/statuses/{id}/context', params] as const
}

export function getApiV1StatusesIdContextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['context']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['context']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.statuses>['context']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['context']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1StatusesIdContextQueryKey>
  >({
    queryKey: getApiV1StatusesIdContextQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .statuses(params)
        .context.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1StatusesIdContext<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['context']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['context']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['context']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatusesIdContextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.statuses>['context']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1StatusesIdContextQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1StatusesIdContext<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['context']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['context']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['context']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatusesIdContextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.statuses>['context']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1StatusesIdContextQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1StatusesIdFavouriteMutationKey() {
  return ['api', '/api/v1/statuses/{id}/favourite', 'POST'] as const
}

export function getPostApiV1StatusesIdFavouriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.statuses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.statuses>['favourite']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.statuses>['favourite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1StatusesIdFavouriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.statuses(params).favourite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1StatusesIdFavourite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourite']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.statuses>['favourite']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.statuses>['favourite']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1StatusesIdFavouriteMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1StatusesIdFavouritedByQueryKey(
  params: Parameters<typeof client.api.v1.statuses>[0],
) {
  return ['api', '/api/v1/statuses/{id}/favourited_by', params] as const
}

export function getApiV1StatusesIdFavouritedByQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1StatusesIdFavouritedByQueryKey>
  >({
    queryKey: getApiV1StatusesIdFavouritedByQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .statuses(params)
        .favourited_by.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1StatusesIdFavouritedBy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatusesIdFavouritedByQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1StatusesIdFavouritedByQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1StatusesIdFavouritedBy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatusesIdFavouritedByQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.statuses>['favourited_by']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1StatusesIdFavouritedByQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1StatusesIdMuteMutationKey() {
  return ['api', '/api/v1/statuses/{id}/mute', 'POST'] as const
}

export function getPostApiV1StatusesIdMuteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['mute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.statuses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['mute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.statuses>['mute']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.statuses>['mute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1StatusesIdMuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.statuses(params).mute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1StatusesIdMute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['mute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['mute']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.statuses>['mute']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.statuses>['mute']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1StatusesIdMuteMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1StatusesIdPinMutationKey() {
  return ['api', '/api/v1/statuses/{id}/pin', 'POST'] as const
}

export function getPostApiV1StatusesIdPinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['pin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.statuses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['pin']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.statuses>['pin']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.statuses>['pin']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1StatusesIdPinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.statuses(params).pin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1StatusesIdPin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['pin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['pin']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.statuses>['pin']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.statuses>['pin']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1StatusesIdPinMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1StatusesIdReblogMutationKey() {
  return ['api', '/api/v1/statuses/{id}/reblog', 'POST'] as const
}

export function getPostApiV1StatusesIdReblogMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblog']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.statuses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblog']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.statuses>['reblog']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.statuses>['reblog']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1StatusesIdReblogMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.statuses(params).reblog.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1StatusesIdReblog<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblog']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblog']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.statuses>['reblog']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.statuses>['reblog']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1StatusesIdReblogMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1StatusesIdRebloggedByQueryKey(
  params: Parameters<typeof client.api.v1.statuses>[0],
) {
  return ['api', '/api/v1/statuses/{id}/reblogged_by', params] as const
}

export function getApiV1StatusesIdRebloggedByQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1StatusesIdRebloggedByQueryKey>
  >({
    queryKey: getApiV1StatusesIdRebloggedByQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .statuses(params)
        .reblogged_by.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1StatusesIdRebloggedBy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatusesIdRebloggedByQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1StatusesIdRebloggedByQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1StatusesIdRebloggedBy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatusesIdRebloggedByQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.statuses>['reblogged_by']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1StatusesIdRebloggedByQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1StatusesIdUnbookmarkMutationKey() {
  return ['api', '/api/v1/statuses/{id}/unbookmark', 'POST'] as const
}

export function getPostApiV1StatusesIdUnbookmarkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unbookmark']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.statuses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unbookmark']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unbookmark']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unbookmark']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1StatusesIdUnbookmarkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.statuses(params).unbookmark.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1StatusesIdUnbookmark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unbookmark']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unbookmark']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unbookmark']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unbookmark']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1StatusesIdUnbookmarkMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1StatusesIdUnfavouriteMutationKey() {
  return ['api', '/api/v1/statuses/{id}/unfavourite', 'POST'] as const
}

export function getPostApiV1StatusesIdUnfavouriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unfavourite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.statuses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unfavourite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unfavourite']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unfavourite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1StatusesIdUnfavouriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.statuses(params).unfavourite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1StatusesIdUnfavourite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unfavourite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unfavourite']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unfavourite']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unfavourite']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1StatusesIdUnfavouriteMutationOptions<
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

export function getPostApiV1StatusesIdUnmuteMutationKey() {
  return ['api', '/api/v1/statuses/{id}/unmute', 'POST'] as const
}

export function getPostApiV1StatusesIdUnmuteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unmute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.statuses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unmute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unmute']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unmute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1StatusesIdUnmuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.statuses(params).unmute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1StatusesIdUnmute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unmute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unmute']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unmute']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unmute']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1StatusesIdUnmuteMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1StatusesIdUnpinMutationKey() {
  return ['api', '/api/v1/statuses/{id}/unpin', 'POST'] as const
}

export function getPostApiV1StatusesIdUnpinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unpin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.statuses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unpin']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unpin']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unpin']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1StatusesIdUnpinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.statuses(params).unpin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1StatusesIdUnpin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unpin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unpin']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unpin']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unpin']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1StatusesIdUnpinMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1StatusesIdUnreblogMutationKey() {
  return ['api', '/api/v1/statuses/{id}/unreblog', 'POST'] as const
}

export function getPostApiV1StatusesIdUnreblogMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unreblog']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.statuses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unreblog']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unreblog']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unreblog']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1StatusesIdUnreblogMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.statuses(params).unreblog.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1StatusesIdUnreblog<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unreblog']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.statuses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.statuses>['unreblog']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.statuses>['unreblog']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.statuses>['unreblog']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1StatusesIdUnreblogMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1SuggestionsQueryKey(
  options?: Parameters<typeof client.api.v1.suggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/suggestions', keyArgs] as const
}

export function getApiV1SuggestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.suggestions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.suggestions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.suggestions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SuggestionsQueryKey>
  >({
    queryKey: getApiV1SuggestionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.suggestions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Suggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.suggestions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.suggestions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1SuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Suggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.suggestions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.suggestions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1SuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiV1SuggestionsIdMutationKey() {
  return ['api', '/api/v1/suggestions/{id}', 'DELETE'] as const
}

export function getDeleteApiV1SuggestionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.suggestions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.suggestions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.suggestions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.suggestions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.suggestions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SuggestionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.suggestions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1SuggestionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.suggestions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.suggestions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.suggestions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.suggestions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.suggestions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1SuggestionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1TimelinesHomeQueryKey(
  options?: Parameters<typeof client.api.v1.timelines.home.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/timelines/home', keyArgs] as const
}

export function getApiV1TimelinesHomeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.timelines.home.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.timelines.home.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.timelines.home.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.timelines.home.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TimelinesHomeQueryKey>
  >({
    queryKey: getApiV1TimelinesHomeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.timelines.home.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1TimelinesHome<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.timelines.home.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.timelines.home.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.timelines.home.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TimelinesHomeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.timelines.home.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1TimelinesHomeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1TimelinesHome<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.timelines.home.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.timelines.home.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.timelines.home.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TimelinesHomeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.timelines.home.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1TimelinesHomeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1TimelinesListListIdQueryKey(
  params: Parameters<typeof client.api.v1.timelines.list>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.timelines.list>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/timelines/list/{list_id}', params, keyArgs] as const
}

export function getApiV1TimelinesListListIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.timelines.list>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.timelines.list>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.list>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TimelinesListListIdQueryKey>
  >({
    queryKey: getApiV1TimelinesListListIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.timelines
        .list(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1TimelinesListListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.timelines.list>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.list>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TimelinesListListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.timelines.list>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1TimelinesListListIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1TimelinesListListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.timelines.list>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.list>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TimelinesListListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.timelines.list>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1TimelinesListListIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1TimelinesPublicQueryKey(
  options?: Parameters<typeof client.api.v1.timelines.public.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/timelines/public', keyArgs] as const
}

export function getApiV1TimelinesPublicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.timelines.public.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.timelines.public.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.timelines.public.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.timelines.public.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TimelinesPublicQueryKey>
  >({
    queryKey: getApiV1TimelinesPublicQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.timelines.public.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1TimelinesPublic<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.timelines.public.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.timelines.public.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.timelines.public.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TimelinesPublicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.timelines.public.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1TimelinesPublicQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1TimelinesPublic<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.timelines.public.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.timelines.public.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.timelines.public.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TimelinesPublicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.timelines.public.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1TimelinesPublicQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1TimelinesTagHashtagQueryKey(
  params: Parameters<typeof client.api.v1.timelines.tag>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.timelines.tag>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/timelines/tag/{hashtag}', params, keyArgs] as const
}

export function getApiV1TimelinesTagHashtagQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.tag>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.tag>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.timelines.tag>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.timelines.tag>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.tag>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TimelinesTagHashtagQueryKey>
  >({
    queryKey: getApiV1TimelinesTagHashtagQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.timelines
        .tag(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1TimelinesTagHashtag<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.tag>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.tag>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.timelines.tag>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.tag>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TimelinesTagHashtagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.timelines.tag>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1TimelinesTagHashtagQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1TimelinesTagHashtag<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.tag>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.tag>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.timelines.tag>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.timelines.tag>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TimelinesTagHashtagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.timelines.tag>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1TimelinesTagHashtagQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1TrendsQueryKey(options?: Parameters<typeof client.api.v1.trends.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/trends', keyArgs] as const
}

export function getApiV1TrendsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.trends.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.trends.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.trends.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.trends.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TrendsQueryKey>
  >({
    queryKey: getApiV1TrendsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.trends.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Trends<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.trends.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.trends.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.trends.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TrendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.trends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1TrendsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Trends<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.trends.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.trends.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.trends.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TrendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.trends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1TrendsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2SearchQueryKey(options: Parameters<typeof client.api.v2.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/search', keyArgs] as const
}

export function getApiV2SearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.search.get>>['error'], null>,
>(options: Parameters<typeof client.api.v2.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2SearchQueryKey>
  >({
    queryKey: getApiV2SearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Search<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2SearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV2SearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Search<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2SearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV2SearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOauthAuthorizeQueryKey(
  options: Parameters<typeof client.oauth.authorize.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth/authorize', keyArgs] as const
}

export function getOauthAuthorizeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(options: Parameters<typeof client.oauth.authorize.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauthAuthorizeQueryKey>
  >({
    queryKey: getOauthAuthorizeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth.authorize.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOauthAuthorize<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOauthAuthorizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.oauth.authorize.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOauthAuthorizeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOauthAuthorize<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOauthAuthorizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.oauth.authorize.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOauthAuthorizeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOauthRevokeMutationKey() {
  return ['oauth', '/oauth/revoke', 'POST'] as const
}

export function getPostOauthRevokeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.revoke.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.revoke.post>[0]
      options?: Parameters<typeof client.oauth.revoke.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthRevoke<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.revoke.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth.revoke.post>[0]
          options?: Parameters<typeof client.oauth.revoke.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthRevokeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauthTokenMutationKey() {
  return ['oauth', '/oauth/token', 'POST'] as const
}

export function getPostOauthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.token.post>[0]
      options?: Parameters<typeof client.oauth.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth.token.post>[0]
          options?: Parameters<typeof client.oauth.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
