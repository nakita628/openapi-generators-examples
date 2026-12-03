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

export function getAccountKey() {
  return ['account'] as const
}

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getResourcesKey() {
  return ['resources'] as const
}

export function getAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/data-sets/{DataSetId}/ingestions/{IngestionId}',
    params,
    params2,
    params3,
  ] as const
}

export function getAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sets'](params2)
        .ingestions(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdQueryOptions<TData, TError>(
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

export function useSuspenseAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdQueryOptions<TData, TError>(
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

export function getPutAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/data-sets/{DataSetId}/ingestions/{IngestionId}',
    'PUT',
  ] as const
}

export function getPutAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sets'](params2)
        .ingestions(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']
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
    getPutAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdMutationOptions<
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

export function getDeleteAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/data-sets/{DataSetId}/ingestions/{IngestionId}',
    'DELETE',
  ] as const
}

export function getDeleteAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sets'](params2)
        .ingestions(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']
            >['delete']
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
    getDeleteAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdMutationOptions<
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

export function getAccountsAwsAccountIdCustomizationsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['customizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{AwsAccountId}/customizations', params, keyArgs] as const
}

export function getAccountsAwsAccountIdCustomizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['customizations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdCustomizationsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdCustomizationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .customizations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdCustomizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdCustomizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['customizations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdCustomizationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdCustomizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdCustomizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['customizations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdCustomizationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAwsAccountIdCustomizationsMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/customizations', 'PUT'] as const
}

export function getPutAccountsAwsAccountIdCustomizationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['customizations']['put']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['customizations']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdCustomizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).customizations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdCustomizations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['customizations']['put']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['customizations']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountsAwsAccountIdCustomizationsMutationOptions<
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

export function getPostAccountsAwsAccountIdCustomizationsMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/customizations', 'POST'] as const
}

export function getPostAccountsAwsAccountIdCustomizationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['customizations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['customizations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdCustomizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).customizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdCustomizations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['customizations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['customizations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAwsAccountIdCustomizationsMutationOptions<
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

export function getDeleteAccountsAwsAccountIdCustomizationsMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/customizations', 'DELETE'] as const
}

export function getDeleteAccountsAwsAccountIdCustomizationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounts>['customizations']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['customizations']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAwsAccountIdCustomizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).customizations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdCustomizations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['customizations']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.accounts>['customizations']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['customizations']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountsAwsAccountIdCustomizationsMutationOptions<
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

export function getAccountAwsAccountIdQueryKey(params: Parameters<typeof client.account>[0]) {
  return ['account', '/account/{AwsAccountId}', params] as const
}

export function getAccountAwsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.account>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.account>[0],
  options?: Parameters<ReturnType<typeof client.account>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.account>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountAwsAccountIdQueryKey>
  >({
    queryKey: getAccountAwsAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .account(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountAwsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.account>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.account>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountAwsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountAwsAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountAwsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.account>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.account>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountAwsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountAwsAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountAwsAccountIdMutationKey() {
  return ['account', '/account/{AwsAccountId}', 'POST'] as const
}

export function getPostAccountAwsAccountIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.account>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account>['post']>[0]
      options?: Parameters<ReturnType<typeof client.account>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountAwsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountAwsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.account>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account>['post']>[0]
          options?: Parameters<ReturnType<typeof client.account>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountAwsAccountIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAccountAwsAccountIdMutationKey() {
  return ['account', '/account/{AwsAccountId}', 'DELETE'] as const
}

export function getDeleteAccountAwsAccountIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.account>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountAwsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountAwsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.account>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountAwsAccountIdMutationOptions<TError, TOnMutateResult>(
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

export function getAccountsAwsAccountIdAnalysesAnalysisIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
) {
  return ['accounts', '/accounts/{AwsAccountId}/analyses/{AnalysisId}', params, params2] as const
}

export function getAccountsAwsAccountIdAnalysesAnalysisIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['analyses']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdAnalysesAnalysisIdQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdAnalysesAnalysisIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .analyses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdAnalysesAnalysisId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdAnalysesAnalysisIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['analyses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdAnalysesAnalysisIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdAnalysesAnalysisId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdAnalysesAnalysisIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['analyses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdAnalysesAnalysisIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAwsAccountIdAnalysesAnalysisIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/analyses/{AnalysisId}', 'PUT'] as const
}

export function getPutAccountsAwsAccountIdAnalysesAnalysisIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['analyses']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['analyses']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdAnalysesAnalysisIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).analyses(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdAnalysesAnalysisId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.accounts>['analyses']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['analyses']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountsAwsAccountIdAnalysesAnalysisIdMutationOptions<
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

export function getPostAccountsAwsAccountIdAnalysesAnalysisIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/analyses/{AnalysisId}', 'POST'] as const
}

export function getPostAccountsAwsAccountIdAnalysesAnalysisIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['analyses']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['analyses']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdAnalysesAnalysisIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).analyses(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdAnalysesAnalysisId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.accounts>['analyses']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['analyses']>['post']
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
  const mutationDefaults = getPostAccountsAwsAccountIdAnalysesAnalysisIdMutationOptions<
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

export function getDeleteAccountsAwsAccountIdAnalysesAnalysisIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/analyses/{AnalysisId}', 'DELETE'] as const
}

export function getDeleteAccountsAwsAccountIdAnalysesAnalysisIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['analyses']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['analyses']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAwsAccountIdAnalysesAnalysisIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).analyses(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdAnalysesAnalysisId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['analyses']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['analyses']>['delete']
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
  const mutationDefaults = getDeleteAccountsAwsAccountIdAnalysesAnalysisIdMutationOptions<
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

export function getAccountsAwsAccountIdDashboardsDashboardIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/dashboards/{DashboardId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdDashboardsDashboardIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdDashboardsDashboardIdQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdDashboardsDashboardIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .dashboards(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdDashboardsDashboardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDashboardsDashboardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdDashboardsDashboardIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdDashboardsDashboardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDashboardsDashboardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdDashboardsDashboardIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAwsAccountIdDashboardsDashboardIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/dashboards/{DashboardId}', 'PUT'] as const
}

export function getPutAccountsAwsAccountIdDashboardsDashboardIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdDashboardsDashboardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).dashboards(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdDashboardsDashboardId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['dashboards']>['put']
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
  const mutationDefaults = getPutAccountsAwsAccountIdDashboardsDashboardIdMutationOptions<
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

export function getPostAccountsAwsAccountIdDashboardsDashboardIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/dashboards/{DashboardId}', 'POST'] as const
}

export function getPostAccountsAwsAccountIdDashboardsDashboardIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdDashboardsDashboardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).dashboards(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdDashboardsDashboardId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['dashboards']>['post']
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
  const mutationDefaults = getPostAccountsAwsAccountIdDashboardsDashboardIdMutationOptions<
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

export function getDeleteAccountsAwsAccountIdDashboardsDashboardIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/dashboards/{DashboardId}', 'DELETE'] as const
}

export function getDeleteAccountsAwsAccountIdDashboardsDashboardIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['dashboards']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAwsAccountIdDashboardsDashboardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .dashboards(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdDashboardsDashboardId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['dashboards']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['dashboards']>['delete']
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
  const mutationDefaults = getDeleteAccountsAwsAccountIdDashboardsDashboardIdMutationOptions<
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

export function getAccountsAwsAccountIdDataSetsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['data-sets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{AwsAccountId}/data-sets', params, keyArgs] as const
}

export function getAccountsAwsAccountIdDataSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['data-sets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdDataSetsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdDataSetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sets'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdDataSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['data-sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdDataSetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdDataSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['data-sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdDataSetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsAwsAccountIdDataSetsMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/data-sets', 'POST'] as const
}

export function getPostAccountsAwsAccountIdDataSetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['data-sets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['data-sets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdDataSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params)['data-sets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdDataSets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['data-sets']['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['data-sets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAwsAccountIdDataSetsMutationOptions<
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

export function getAccountsAwsAccountIdDataSourcesQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['data-sources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{AwsAccountId}/data-sources', params, keyArgs] as const
}

export function getAccountsAwsAccountIdDataSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['data-sources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdDataSourcesQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdDataSourcesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sources'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdDataSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['data-sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdDataSourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdDataSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['data-sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdDataSourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsAwsAccountIdDataSourcesMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/data-sources', 'POST'] as const
}

export function getPostAccountsAwsAccountIdDataSourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['data-sources']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['data-sources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdDataSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params)['data-sources'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdDataSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['data-sources']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['data-sources']['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['data-sources']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAwsAccountIdDataSourcesMutationOptions<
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

export function getAccountsAwsAccountIdFoldersFolderIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
) {
  return ['accounts', '/accounts/{AwsAccountId}/folders/{FolderId}', params, params2] as const
}

export function getAccountsAwsAccountIdFoldersFolderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['folders']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdFoldersFolderIdQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdFoldersFolderIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .folders(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdFoldersFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdFoldersFolderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['folders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdFoldersFolderIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdFoldersFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdFoldersFolderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['folders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdFoldersFolderIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAwsAccountIdFoldersFolderIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/folders/{FolderId}', 'PUT'] as const
}

export function getPutAccountsAwsAccountIdFoldersFolderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['folders']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['folders']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdFoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).folders(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdFoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.accounts>['folders']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['folders']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountsAwsAccountIdFoldersFolderIdMutationOptions<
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

export function getPostAccountsAwsAccountIdFoldersFolderIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/folders/{FolderId}', 'POST'] as const
}

export function getPostAccountsAwsAccountIdFoldersFolderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['folders']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['folders']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdFoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).folders(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdFoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.accounts>['folders']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['folders']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAwsAccountIdFoldersFolderIdMutationOptions<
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

export function getDeleteAccountsAwsAccountIdFoldersFolderIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/folders/{FolderId}', 'DELETE'] as const
}

export function getDeleteAccountsAwsAccountIdFoldersFolderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['folders']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['folders']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAwsAccountIdFoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).folders(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdFoldersFolderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['folders']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['folders']>['delete']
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
  const mutationDefaults = getDeleteAccountsAwsAccountIdFoldersFolderIdMutationOptions<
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

export function getPutAccountsAwsAccountIdFoldersFolderIdMembersMemberTypeMemberIdMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/folders/{FolderId}/members/{MemberType}/{MemberId}',
    'PUT',
  ] as const
}

export function getPutAccountsAwsAccountIdFoldersFolderIdMembersMemberTypeMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdFoldersFolderIdMembersMemberTypeMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .folders(params2)
        .members(params3)(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdFoldersFolderIdMembersMemberTypeMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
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
    getPutAccountsAwsAccountIdFoldersFolderIdMembersMemberTypeMemberIdMutationOptions<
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

export function getDeleteAccountsAwsAccountIdFoldersFolderIdMembersMemberTypeMemberIdMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/folders/{FolderId}/members/{MemberType}/{MemberId}',
    'DELETE',
  ] as const
}

export function getDeleteAccountsAwsAccountIdFoldersFolderIdMembersMemberTypeMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAwsAccountIdFoldersFolderIdMembersMemberTypeMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .folders(params2)
        .members(params3)(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdFoldersFolderIdMembersMemberTypeMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']>
            >['delete']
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
    getDeleteAccountsAwsAccountIdFoldersFolderIdMembersMemberTypeMemberIdMutationOptions<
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

export function getAccountsAwsAccountIdNamespacesNamespaceGroupsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdNamespacesNamespaceGroupsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceGroupsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdNamespacesNamespaceGroupsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdNamespacesNamespaceGroups<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceGroupsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdNamespacesNamespaceGroups<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceGroupsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsAwsAccountIdNamespacesNamespaceGroupsMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups', 'POST'] as const
}

export function getPostAccountsAwsAccountIdNamespacesNamespaceGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdNamespacesNamespaceGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        .groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdNamespacesNamespaceGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']['post']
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
  const mutationDefaults = getPostAccountsAwsAccountIdNamespacesNamespaceGroupsMutationOptions<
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

export function getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['members']
  >[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups/{GroupName}/members/{MemberName}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
          >['members']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
          >['members']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['members']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['members']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
            >['members']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameQueryKey
    >
  >({
    queryKey: getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        .groups(params3)
        .members(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
          >['members']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
          >['members']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['members']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
                >['members']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
        >['members']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
          >['members']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
          >['members']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['members']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
                >['members']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
        >['members']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups/{GroupName}/members/{MemberName}',
    'PUT',
  ] as const
}

export function getPutAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
          >['members']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['members']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
            >['members']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
          >['members']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
          >['members']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        .groups(params3)
        .members(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
          >['members']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['members']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
                >['members']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
              >['members']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
              >['members']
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
    getPutAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameMutationOptions<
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

export function getDeleteAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups/{GroupName}/members/{MemberName}',
    'DELETE',
  ] as const
}

export function getDeleteAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
          >['members']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['members']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
            >['members']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
          >['members']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
          >['members']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        .groups(params3)
        .members(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
          >['members']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['members']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
                >['members']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
              >['members']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
              >['members']
            >['delete']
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
    getDeleteAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameMutationOptions<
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

export function getPostAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsIndexMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/iam-policy-assignments/',
    'POST',
  ] as const
}

export function getPostAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.accounts>['namespaces']
        >['iam-policy-assignments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.accounts>['namespaces']
          >['iam-policy-assignments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.accounts>['namespaces']
        >['iam-policy-assignments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.accounts>['namespaces']
        >['iam-policy-assignments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        ['iam-policy-assignments'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.accounts>['namespaces']
        >['iam-policy-assignments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.accounts>['namespaces']
              >['iam-policy-assignments']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.accounts>['namespaces']
            >['iam-policy-assignments']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.accounts>['namespaces']
            >['iam-policy-assignments']['post']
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
    getPostAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsIndexMutationOptions<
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

export function getPostAccountsAwsAccountIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}', 'POST'] as const
}

export function getPostAccountsAwsAccountIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAwsAccountIdMutationOptions<TError, TOnMutateResult>(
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

export function getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/data-sets/{DataSetId}/refresh-schedules',
    params,
    params2,
  ] as const
}

export function getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sets'](params2)
        ['refresh-schedules'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedules<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.accounts>['data-sets']
              >['refresh-schedules']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedules<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.accounts>['data-sets']
              >['refresh-schedules']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/data-sets/{DataSetId}/refresh-schedules',
    'PUT',
  ] as const
}

export function getPutAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sets'](params2)
        ['refresh-schedules'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.accounts>['data-sets']
              >['refresh-schedules']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['put']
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
    getPutAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesMutationOptions<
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

export function getPostAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/data-sets/{DataSetId}/refresh-schedules',
    'POST',
  ] as const
}

export function getPostAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sets'](params2)
        ['refresh-schedules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.accounts>['data-sets']
              >['refresh-schedules']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']['post']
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
    getPostAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesMutationOptions<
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

export function getAccountsAwsAccountIdTemplatesTemplateIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/templates/{TemplateId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdTemplatesTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdTemplatesTemplateIdQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdTemplatesTemplateIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .templates(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdTemplatesTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdTemplatesTemplateIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdTemplatesTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdTemplatesTemplateIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAwsAccountIdTemplatesTemplateIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/templates/{TemplateId}', 'PUT'] as const
}

export function getPutAccountsAwsAccountIdTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).templates(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdTemplatesTemplateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['templates']>['put']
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
  const mutationDefaults = getPutAccountsAwsAccountIdTemplatesTemplateIdMutationOptions<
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

export function getPostAccountsAwsAccountIdTemplatesTemplateIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/templates/{TemplateId}', 'POST'] as const
}

export function getPostAccountsAwsAccountIdTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).templates(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdTemplatesTemplateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['templates']>['post']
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
  const mutationDefaults = getPostAccountsAwsAccountIdTemplatesTemplateIdMutationOptions<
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

export function getDeleteAccountsAwsAccountIdTemplatesTemplateIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/templates/{TemplateId}', 'DELETE'] as const
}

export function getDeleteAccountsAwsAccountIdTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAwsAccountIdTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).templates(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdTemplatesTemplateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['templates']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['templates']>['delete']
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
  const mutationDefaults = getDeleteAccountsAwsAccountIdTemplatesTemplateIdMutationOptions<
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

export function getAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/templates/{TemplateId}/aliases/{AliasName}',
    params,
    params2,
    params3,
  ] as const
}

export function getAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .templates(params2)
        .aliases(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameQueryOptions<TData, TError>(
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

export function useSuspenseAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameQueryOptions<TData, TError>(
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

export function getPutAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/templates/{TemplateId}/aliases/{AliasName}',
    'PUT',
  ] as const
}

export function getPutAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .templates(params2)
        .aliases(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']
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
    getPutAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameMutationOptions<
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

export function getPostAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/templates/{TemplateId}/aliases/{AliasName}',
    'POST',
  ] as const
}

export function getPostAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .templates(params2)
        .aliases(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']
            >['post']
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
    getPostAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameMutationOptions<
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

export function getDeleteAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/templates/{TemplateId}/aliases/{AliasName}',
    'DELETE',
  ] as const
}

export function getDeleteAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .templates(params2)
        .aliases(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']
            >['delete']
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
    getDeleteAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameMutationOptions<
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

export function getAccountsAwsAccountIdThemesThemeIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/themes/{ThemeId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdThemesThemeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdThemesThemeIdQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdThemesThemeIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .themes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdThemesThemeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdThemesThemeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdThemesThemeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdThemesThemeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdThemesThemeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdThemesThemeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAwsAccountIdThemesThemeIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/themes/{ThemeId}', 'PUT'] as const
}

export function getPutAccountsAwsAccountIdThemesThemeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdThemesThemeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).themes(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdThemesThemeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountsAwsAccountIdThemesThemeIdMutationOptions<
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

export function getPostAccountsAwsAccountIdThemesThemeIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/themes/{ThemeId}', 'POST'] as const
}

export function getPostAccountsAwsAccountIdThemesThemeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdThemesThemeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).themes(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdThemesThemeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAwsAccountIdThemesThemeIdMutationOptions<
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

export function getDeleteAccountsAwsAccountIdThemesThemeIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/themes/{ThemeId}', 'DELETE'] as const
}

export function getDeleteAccountsAwsAccountIdThemesThemeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAwsAccountIdThemesThemeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).themes(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdThemesThemeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['themes']>['delete']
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
  const mutationDefaults = getDeleteAccountsAwsAccountIdThemesThemeIdMutationOptions<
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

export function getAccountsAwsAccountIdThemesThemeIdAliasesAliasNameQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/themes/{ThemeId}/aliases/{AliasName}',
    params,
    params2,
    params3,
  ] as const
}

export function getAccountsAwsAccountIdThemesThemeIdAliasesAliasNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdThemesThemeIdAliasesAliasNameQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdThemesThemeIdAliasesAliasNameQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .themes(params2)
        .aliases(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdThemesThemeIdAliasesAliasName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdThemesThemeIdAliasesAliasNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdThemesThemeIdAliasesAliasNameQueryOptions<TData, TError>(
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

export function useSuspenseAccountsAwsAccountIdThemesThemeIdAliasesAliasName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdThemesThemeIdAliasesAliasNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdThemesThemeIdAliasesAliasNameQueryOptions<TData, TError>(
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

export function getPutAccountsAwsAccountIdThemesThemeIdAliasesAliasNameMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/themes/{ThemeId}/aliases/{AliasName}',
    'PUT',
  ] as const
}

export function getPutAccountsAwsAccountIdThemesThemeIdAliasesAliasNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdThemesThemeIdAliasesAliasNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .themes(params2)
        .aliases(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdThemesThemeIdAliasesAliasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['put']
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
  const mutationDefaults = getPutAccountsAwsAccountIdThemesThemeIdAliasesAliasNameMutationOptions<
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

export function getPostAccountsAwsAccountIdThemesThemeIdAliasesAliasNameMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/themes/{ThemeId}/aliases/{AliasName}',
    'POST',
  ] as const
}

export function getPostAccountsAwsAccountIdThemesThemeIdAliasesAliasNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdThemesThemeIdAliasesAliasNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .themes(params2)
        .aliases(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdThemesThemeIdAliasesAliasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['post']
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
  const mutationDefaults = getPostAccountsAwsAccountIdThemesThemeIdAliasesAliasNameMutationOptions<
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

export function getDeleteAccountsAwsAccountIdThemesThemeIdAliasesAliasNameMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/themes/{ThemeId}/aliases/{AliasName}',
    'DELETE',
  ] as const
}

export function getDeleteAccountsAwsAccountIdThemesThemeIdAliasesAliasNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAwsAccountIdThemesThemeIdAliasesAliasNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .themes(params2)
        .aliases(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdThemesThemeIdAliasesAliasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']
            >['delete']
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
    getDeleteAccountsAwsAccountIdThemesThemeIdAliasesAliasNameMutationOptions<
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

export function getAccountsAwsAccountIdDataSetsDataSetIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
) {
  return ['accounts', '/accounts/{AwsAccountId}/data-sets/{DataSetId}', params, params2] as const
}

export function getAccountsAwsAccountIdDataSetsDataSetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdDataSetsDataSetIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sets'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdDataSetsDataSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdDataSetsDataSetIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdDataSetsDataSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdDataSetsDataSetIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAwsAccountIdDataSetsDataSetIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/data-sets/{DataSetId}', 'PUT'] as const
}

export function getPutAccountsAwsAccountIdDataSetsDataSetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdDataSetsDataSetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params)['data-sets'](params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdDataSetsDataSetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['data-sets']>['put']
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
  const mutationDefaults = getPutAccountsAwsAccountIdDataSetsDataSetIdMutationOptions<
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

export function getDeleteAccountsAwsAccountIdDataSetsDataSetIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/data-sets/{DataSetId}', 'DELETE'] as const
}

export function getDeleteAccountsAwsAccountIdDataSetsDataSetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAwsAccountIdDataSetsDataSetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sets'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdDataSetsDataSetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['data-sets']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['data-sets']>['delete']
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
  const mutationDefaults = getDeleteAccountsAwsAccountIdDataSetsDataSetIdMutationOptions<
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

export function getAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/data-sets/{DataSetId}/refresh-properties',
    params,
    params2,
  ] as const
}

export function getAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sets'](params2)
        ['refresh-properties'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdDataSetsDataSetIdRefreshProperties<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.accounts>['data-sets']
              >['refresh-properties']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdDataSetsDataSetIdRefreshProperties<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.accounts>['data-sets']
              >['refresh-properties']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/data-sets/{DataSetId}/refresh-properties',
    'PUT',
  ] as const
}

export function getPutAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sets'](params2)
        ['refresh-properties'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdDataSetsDataSetIdRefreshProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.accounts>['data-sets']
              >['refresh-properties']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['put']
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
    getPutAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesMutationOptions<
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

export function getDeleteAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/data-sets/{DataSetId}/refresh-properties',
    'DELETE',
  ] as const
}

export function getDeleteAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.accounts>['data-sets']
          >['refresh-properties']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sets'](params2)
        ['refresh-properties'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdDataSetsDataSetIdRefreshProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-properties']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.accounts>['data-sets']
              >['refresh-properties']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.accounts>['data-sets']
            >['refresh-properties']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.accounts>['data-sets']
            >['refresh-properties']['delete']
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
    getDeleteAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesMutationOptions<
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

export function getAccountsAwsAccountIdDataSourcesDataSourceIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sources']>[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/data-sources/{DataSourceId}',
    params,
    params2,
  ] as const
}

export function getAccountsAwsAccountIdDataSourcesDataSourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sources']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdDataSourcesDataSourceIdQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdDataSourcesDataSourceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sources'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdDataSourcesDataSourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSourcesDataSourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdDataSourcesDataSourceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdDataSourcesDataSourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSourcesDataSourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdDataSourcesDataSourceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAwsAccountIdDataSourcesDataSourceIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/data-sources/{DataSourceId}', 'PUT'] as const
}

export function getPutAccountsAwsAccountIdDataSourcesDataSourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdDataSourcesDataSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sources'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdDataSourcesDataSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['data-sources']>['put']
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
  const mutationDefaults = getPutAccountsAwsAccountIdDataSourcesDataSourceIdMutationOptions<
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

export function getDeleteAccountsAwsAccountIdDataSourcesDataSourceIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/data-sources/{DataSourceId}', 'DELETE'] as const
}

export function getDeleteAccountsAwsAccountIdDataSourcesDataSourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['data-sources']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAwsAccountIdDataSourcesDataSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sources'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdDataSourcesDataSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sources']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['data-sources']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['data-sources']>['delete']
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
  const mutationDefaults = getDeleteAccountsAwsAccountIdDataSourcesDataSourceIdMutationOptions<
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

export function getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups/{GroupName}',
    params,
    params2,
    params3,
  ] as const
}

export function getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        .groups(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdNamespacesNamespaceGroupsGroupName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameQueryOptions<TData, TError>(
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

export function useSuspenseAccountsAwsAccountIdNamespacesNamespaceGroupsGroupName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameQueryOptions<TData, TError>(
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

export function getPutAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups/{GroupName}',
    'PUT',
  ] as const
}

export function getPutAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        .groups(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdNamespacesNamespaceGroupsGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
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
    getPutAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMutationOptions<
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

export function getDeleteAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups/{GroupName}',
    'DELETE',
  ] as const
}

export function getDeleteAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        .groups(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdNamespacesNamespaceGroupsGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
            >['delete']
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
    getDeleteAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMutationOptions<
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

export function getDeleteAccountsAwsAccountIdNamespaceNamespaceIamPolicyAssignmentsAssignmentNameMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespace/{Namespace}/iam-policy-assignments/{AssignmentName}',
    'DELETE',
  ] as const
}

export function getDeleteAccountsAwsAccountIdNamespaceNamespaceIamPolicyAssignmentsAssignmentNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespace']>['iam-policy-assignments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespace']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['namespace']>['iam-policy-assignments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespace']>['iam-policy-assignments']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespace']>['iam-policy-assignments']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespace']>['iam-policy-assignments']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAccountsAwsAccountIdNamespaceNamespaceIamPolicyAssignmentsAssignmentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .namespace(params2)
        ['iam-policy-assignments'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdNamespaceNamespaceIamPolicyAssignmentsAssignmentName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespace']>['iam-policy-assignments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespace']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['namespace']>['iam-policy-assignments']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.accounts>['namespace']
                >['iam-policy-assignments']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespace']>['iam-policy-assignments']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespace']>['iam-policy-assignments']
            >['delete']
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
    getDeleteAccountsAwsAccountIdNamespaceNamespaceIamPolicyAssignmentsAssignmentNameMutationOptions<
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

export function getAccountsAwsAccountIdNamespacesNamespaceQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
) {
  return ['accounts', '/accounts/{AwsAccountId}/namespaces/{Namespace}', params, params2] as const
}

export function getAccountsAwsAccountIdNamespacesNamespaceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdNamespacesNamespaceQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdNamespacesNamespace<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdNamespacesNamespace<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAccountsAwsAccountIdNamespacesNamespaceMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/namespaces/{Namespace}', 'DELETE'] as const
}

export function getDeleteAccountsAwsAccountIdNamespacesNamespaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['namespaces']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAwsAccountIdNamespacesNamespaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdNamespacesNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['delete']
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
  const mutationDefaults = getDeleteAccountsAwsAccountIdNamespacesNamespaceMutationOptions<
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

export function getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
  >[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/data-sets/{DataSetId}/refresh-schedules/{ScheduleId}',
    params,
    params2,
    params3,
  ] as const
}

export function getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleIdQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sets'](params2)
        ['refresh-schedules'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleIdMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/data-sets/{DataSetId}/refresh-schedules/{ScheduleId}',
    'DELETE',
  ] as const
}

export function getDeleteAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sets'](params2)
        ['refresh-schedules'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['data-sets']>['refresh-schedules']
            >['delete']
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
    getDeleteAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleIdMutationOptions<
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

export function getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/users/{UserName}',
    params,
    params2,
    params3,
  ] as const
}

export function getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        .users(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdNamespacesNamespaceUsersUserName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameQueryOptions<TData, TError>(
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

export function useSuspenseAccountsAwsAccountIdNamespacesNamespaceUsersUserName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameQueryOptions<TData, TError>(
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

export function getPutAccountsAwsAccountIdNamespacesNamespaceUsersUserNameMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/users/{UserName}',
    'PUT',
  ] as const
}

export function getPutAccountsAwsAccountIdNamespacesNamespaceUsersUserNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdNamespacesNamespaceUsersUserNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        .users(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdNamespacesNamespaceUsersUserName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['put']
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
    getPutAccountsAwsAccountIdNamespacesNamespaceUsersUserNameMutationOptions<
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

export function getDeleteAccountsAwsAccountIdNamespacesNamespaceUsersUserNameMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/users/{UserName}',
    'DELETE',
  ] as const
}

export function getDeleteAccountsAwsAccountIdNamespacesNamespaceUsersUserNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAwsAccountIdNamespacesNamespaceUsersUserNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        .users(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdNamespacesNamespaceUsersUserName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
            >['delete']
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
    getDeleteAccountsAwsAccountIdNamespacesNamespaceUsersUserNameMutationOptions<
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

export function getDeleteAccountsAwsAccountIdNamespacesNamespaceUserPrincipalsPrincipalIdMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/user-principals/{PrincipalId}',
    'DELETE',
  ] as const
}

export function getDeleteAccountsAwsAccountIdNamespacesNamespaceUserPrincipalsPrincipalIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['user-principals']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['namespaces']>['user-principals']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['user-principals']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['user-principals']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['user-principals']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAccountsAwsAccountIdNamespacesNamespaceUserPrincipalsPrincipalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        ['user-principals'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAwsAccountIdNamespacesNamespaceUserPrincipalsPrincipalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['user-principals']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['namespaces']>['user-principals']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['user-principals']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespaces']>['user-principals']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespaces']>['user-principals']
            >['delete']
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
    getDeleteAccountsAwsAccountIdNamespacesNamespaceUserPrincipalsPrincipalIdMutationOptions<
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

export function getAccountsAwsAccountIdSettingsQueryKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{AwsAccountId}/settings', params] as const
}

export function getAccountsAwsAccountIdSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdSettingsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAwsAccountIdSettingsMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/settings', 'PUT'] as const
}

export function getPutAccountsAwsAccountIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['settings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['settings']['put']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['settings']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountsAwsAccountIdSettingsMutationOptions<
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

export function getAccountsAwsAccountIdAnalysesAnalysisIdDefinitionQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/analyses/{AnalysisId}/definition',
    params,
    params2,
  ] as const
}

export function getAccountsAwsAccountIdAnalysesAnalysisIdDefinitionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['definition']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['definition']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['analyses']>['definition']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['definition']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdAnalysesAnalysisIdDefinitionQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdAnalysesAnalysisIdDefinitionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .analyses(params2)
        .definition.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdAnalysesAnalysisIdDefinition<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['definition']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['definition']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['analyses']>['definition']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdAnalysesAnalysisIdDefinitionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['analyses']>['definition']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdAnalysesAnalysisIdDefinitionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdAnalysesAnalysisIdDefinition<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['definition']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['definition']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['analyses']>['definition']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdAnalysesAnalysisIdDefinitionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['analyses']>['definition']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdAnalysesAnalysisIdDefinitionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdAnalysesAnalysisIdPermissionsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/analyses/{AnalysisId}/permissions',
    params,
    params2,
  ] as const
}

export function getAccountsAwsAccountIdAnalysesAnalysisIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdAnalysesAnalysisIdPermissionsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdAnalysesAnalysisIdPermissionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .analyses(params2)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdAnalysesAnalysisIdPermissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdAnalysesAnalysisIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdAnalysesAnalysisIdPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdAnalysesAnalysisIdPermissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdAnalysesAnalysisIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdAnalysesAnalysisIdPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAwsAccountIdAnalysesAnalysisIdPermissionsMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/analyses/{AnalysisId}/permissions', 'PUT'] as const
}

export function getPutAccountsAwsAccountIdAnalysesAnalysisIdPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdAnalysesAnalysisIdPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .analyses(params2)
        .permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdAnalysesAnalysisIdPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['analyses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['analyses']>['permissions']['put']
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
  const mutationDefaults = getPutAccountsAwsAccountIdAnalysesAnalysisIdPermissionsMutationOptions<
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

export function getAccountsAwsAccountIdDashboardsDashboardIdDefinitionQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['dashboards']>['definition']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/dashboards/{DashboardId}/definition',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdDashboardsDashboardIdDefinitionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['definition']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['definition']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['dashboards']>['definition']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['dashboards']>['definition']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdDashboardsDashboardIdDefinitionQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdDashboardsDashboardIdDefinitionQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .dashboards(params2)
        .definition.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdDashboardsDashboardIdDefinition<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['definition']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['definition']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['dashboards']>['definition']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDashboardsDashboardIdDefinitionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['dashboards']>['definition']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdDashboardsDashboardIdDefinitionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdDashboardsDashboardIdDefinition<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['definition']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['definition']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['dashboards']>['definition']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDashboardsDashboardIdDefinitionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['dashboards']>['definition']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdDashboardsDashboardIdDefinitionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdDashboardsDashboardIdPermissionsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/dashboards/{DashboardId}/permissions',
    params,
    params2,
  ] as const
}

export function getAccountsAwsAccountIdDashboardsDashboardIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdDashboardsDashboardIdPermissionsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdDashboardsDashboardIdPermissionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .dashboards(params2)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdDashboardsDashboardIdPermissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDashboardsDashboardIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdDashboardsDashboardIdPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdDashboardsDashboardIdPermissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDashboardsDashboardIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdDashboardsDashboardIdPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAwsAccountIdDashboardsDashboardIdPermissionsMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/dashboards/{DashboardId}/permissions',
    'PUT',
  ] as const
}

export function getPutAccountsAwsAccountIdDashboardsDashboardIdPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdDashboardsDashboardIdPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .dashboards(params2)
        .permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdDashboardsDashboardIdPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['dashboards']>['permissions']['put']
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
    getPutAccountsAwsAccountIdDashboardsDashboardIdPermissionsMutationOptions<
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

export function getAccountsAwsAccountIdDataSetsDataSetIdPermissionsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/data-sets/{DataSetId}/permissions',
    params,
    params2,
  ] as const
}

export function getAccountsAwsAccountIdDataSetsDataSetIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdPermissionsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdDataSetsDataSetIdPermissionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sets'](params2)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdDataSetsDataSetIdPermissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdDataSetsDataSetIdPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdDataSetsDataSetIdPermissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdDataSetsDataSetIdPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsAwsAccountIdDataSetsDataSetIdPermissionsMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/data-sets/{DataSetId}/permissions', 'POST'] as const
}

export function getPostAccountsAwsAccountIdDataSetsDataSetIdPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdDataSetsDataSetIdPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sets'](params2)
        .permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdDataSetsDataSetIdPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['data-sets']>['permissions']['post']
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
  const mutationDefaults = getPostAccountsAwsAccountIdDataSetsDataSetIdPermissionsMutationOptions<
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

export function getAccountsAwsAccountIdDataSourcesDataSourceIdPermissionsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sources']>[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/data-sources/{DataSourceId}/permissions',
    params,
    params2,
  ] as const
}

export function getAccountsAwsAccountIdDataSourcesDataSourceIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sources']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdDataSourcesDataSourceIdPermissionsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdDataSourcesDataSourceIdPermissionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sources'](params2)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdDataSourcesDataSourceIdPermissions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSourcesDataSourceIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdDataSourcesDataSourceIdPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdDataSourcesDataSourceIdPermissions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSourcesDataSourceIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdDataSourcesDataSourceIdPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsAwsAccountIdDataSourcesDataSourceIdPermissionsMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/data-sources/{DataSourceId}/permissions',
    'POST',
  ] as const
}

export function getPostAccountsAwsAccountIdDataSourcesDataSourceIdPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdDataSourcesDataSourceIdPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sources'](params2)
        .permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdDataSourcesDataSourceIdPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['data-sources']>['permissions']['post']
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
    getPostAccountsAwsAccountIdDataSourcesDataSourceIdPermissionsMutationOptions<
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

export function getAccountsAwsAccountIdFoldersFolderIdPermissionsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/folders/{FolderId}/permissions',
    params,
    params2,
  ] as const
}

export function getAccountsAwsAccountIdFoldersFolderIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdFoldersFolderIdPermissionsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdFoldersFolderIdPermissionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .folders(params2)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdFoldersFolderIdPermissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdFoldersFolderIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdFoldersFolderIdPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdFoldersFolderIdPermissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdFoldersFolderIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdFoldersFolderIdPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAwsAccountIdFoldersFolderIdPermissionsMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/folders/{FolderId}/permissions', 'PUT'] as const
}

export function getPutAccountsAwsAccountIdFoldersFolderIdPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdFoldersFolderIdPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .folders(params2)
        .permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdFoldersFolderIdPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['folders']>['permissions']['put']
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
  const mutationDefaults = getPutAccountsAwsAccountIdFoldersFolderIdPermissionsMutationOptions<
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

export function getAccountsAwsAccountIdFoldersFolderIdResolvedPermissionsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/folders/{FolderId}/resolved-permissions',
    params,
    params2,
  ] as const
}

export function getAccountsAwsAccountIdFoldersFolderIdResolvedPermissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['folders']>['resolved-permissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['folders']>['resolved-permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['folders']>['resolved-permissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['folders']>['resolved-permissions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdFoldersFolderIdResolvedPermissionsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdFoldersFolderIdResolvedPermissionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .folders(params2)
        ['resolved-permissions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdFoldersFolderIdResolvedPermissions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['folders']>['resolved-permissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['folders']>['resolved-permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.accounts>['folders']
              >['resolved-permissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdFoldersFolderIdResolvedPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['folders']>['resolved-permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdFoldersFolderIdResolvedPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdFoldersFolderIdResolvedPermissions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['folders']>['resolved-permissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['folders']>['resolved-permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.accounts>['folders']
              >['resolved-permissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdFoldersFolderIdResolvedPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['folders']>['resolved-permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdFoldersFolderIdResolvedPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentNameQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
  >[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/iam-policy-assignments/{AssignmentName}',
    params,
    params2,
    params3,
  ] as const
}

export function getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentNameQueryKey
    >
  >({
    queryKey: getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentNameQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        ['iam-policy-assignments'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.accounts>['namespaces']
                >['iam-policy-assignments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.accounts>['namespaces']
                >['iam-policy-assignments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentNameMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/iam-policy-assignments/{AssignmentName}',
    'PUT',
  ] as const
}

export function getPutAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        ['iam-policy-assignments'](params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.accounts>['namespaces']
                >['iam-policy-assignments']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']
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
    getPutAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentNameMutationOptions<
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

export function getAccountsAwsAccountIdIpRestrictionQueryKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{AwsAccountId}/ip-restriction', params] as const
}

export function getAccountsAwsAccountIdIpRestrictionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['ip-restriction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['ip-restriction']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['ip-restriction']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['ip-restriction']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdIpRestrictionQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdIpRestrictionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        ['ip-restriction'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdIpRestriction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['ip-restriction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['ip-restriction']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['ip-restriction']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdIpRestrictionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['ip-restriction']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdIpRestrictionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdIpRestriction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['ip-restriction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['ip-restriction']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['ip-restriction']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdIpRestrictionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['ip-restriction']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdIpRestrictionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsAwsAccountIdIpRestrictionMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/ip-restriction', 'POST'] as const
}

export function getPostAccountsAwsAccountIdIpRestrictionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['ip-restriction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['ip-restriction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['ip-restriction']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['ip-restriction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdIpRestrictionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params)['ip-restriction'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdIpRestriction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['ip-restriction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['ip-restriction']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['ip-restriction']['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['ip-restriction']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAwsAccountIdIpRestrictionMutationOptions<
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

export function getAccountsAwsAccountIdTemplatesTemplateIdDefinitionQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['templates']>['definition']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/templates/{TemplateId}/definition',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdTemplatesTemplateIdDefinitionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['definition']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['definition']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['templates']>['definition']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['definition']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdTemplatesTemplateIdDefinitionQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdTemplatesTemplateIdDefinitionQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .templates(params2)
        .definition.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdTemplatesTemplateIdDefinition<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['definition']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['definition']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['templates']>['definition']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdTemplatesTemplateIdDefinitionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['templates']>['definition']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdTemplatesTemplateIdDefinitionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdTemplatesTemplateIdDefinition<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['definition']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['definition']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['templates']>['definition']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdTemplatesTemplateIdDefinitionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['templates']>['definition']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdTemplatesTemplateIdDefinitionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdTemplatesTemplateIdPermissionsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/templates/{TemplateId}/permissions',
    params,
    params2,
  ] as const
}

export function getAccountsAwsAccountIdTemplatesTemplateIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdTemplatesTemplateIdPermissionsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdTemplatesTemplateIdPermissionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .templates(params2)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdTemplatesTemplateIdPermissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdTemplatesTemplateIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdTemplatesTemplateIdPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdTemplatesTemplateIdPermissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdTemplatesTemplateIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdTemplatesTemplateIdPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAwsAccountIdTemplatesTemplateIdPermissionsMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/templates/{TemplateId}/permissions', 'PUT'] as const
}

export function getPutAccountsAwsAccountIdTemplatesTemplateIdPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdTemplatesTemplateIdPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .templates(params2)
        .permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdTemplatesTemplateIdPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['templates']>['permissions']['put']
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
  const mutationDefaults = getPutAccountsAwsAccountIdTemplatesTemplateIdPermissionsMutationOptions<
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

export function getAccountsAwsAccountIdThemesThemeIdPermissionsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
) {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/themes/{ThemeId}/permissions',
    params,
    params2,
  ] as const
}

export function getAccountsAwsAccountIdThemesThemeIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdThemesThemeIdPermissionsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdThemesThemeIdPermissionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .themes(params2)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdThemesThemeIdPermissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdThemesThemeIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdThemesThemeIdPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdThemesThemeIdPermissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdThemesThemeIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdThemesThemeIdPermissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAwsAccountIdThemesThemeIdPermissionsMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/themes/{ThemeId}/permissions', 'PUT'] as const
}

export function getPutAccountsAwsAccountIdThemesThemeIdPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdThemesThemeIdPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .themes(params2)
        .permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdThemesThemeIdPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['themes']>['permissions']['put']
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
  const mutationDefaults = getPutAccountsAwsAccountIdThemesThemeIdPermissionsMutationOptions<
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

export function getPostAccountsAwsAccountIdEmbedUrlAnonymousUserMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/embed-url/anonymous-user', 'POST'] as const
}

export function getPostAccountsAwsAccountIdEmbedUrlAnonymousUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['embed-url']['anonymous-user']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounts>['embed-url']['anonymous-user']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['embed-url']['anonymous-user']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.accounts>['embed-url']['anonymous-user']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdEmbedUrlAnonymousUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['embed-url']['anonymous-user'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdEmbedUrlAnonymousUser<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['embed-url']['anonymous-user']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounts>['embed-url']['anonymous-user']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.accounts>['embed-url']['anonymous-user']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.accounts>['embed-url']['anonymous-user']['post']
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
  const mutationDefaults = getPostAccountsAwsAccountIdEmbedUrlAnonymousUserMutationOptions<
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

export function getPostAccountsAwsAccountIdEmbedUrlRegisteredUserMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/embed-url/registered-user', 'POST'] as const
}

export function getPostAccountsAwsAccountIdEmbedUrlRegisteredUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['embed-url']['registered-user']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounts>['embed-url']['registered-user']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.accounts>['embed-url']['registered-user']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.accounts>['embed-url']['registered-user']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdEmbedUrlRegisteredUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['embed-url']['registered-user'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdEmbedUrlRegisteredUser<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['embed-url']['registered-user']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounts>['embed-url']['registered-user']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.accounts>['embed-url']['registered-user']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.accounts>['embed-url']['registered-user']['post']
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
  const mutationDefaults = getPostAccountsAwsAccountIdEmbedUrlRegisteredUserMutationOptions<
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

export function getAccountsAwsAccountIdDashboardsDashboardIdEmbedUrlCredsTypeQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['dashboards']>['embed-url#creds-type']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/dashboards/{DashboardId}/embed-url#creds-type',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdDashboardsDashboardIdEmbedUrlCredsTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['dashboards']>['embed-url#creds-type']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['dashboards']>['embed-url#creds-type']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['dashboards']>['embed-url#creds-type']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.accounts>['dashboards']
          >['embed-url#creds-type']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdDashboardsDashboardIdEmbedUrlCredsTypeQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdDashboardsDashboardIdEmbedUrlCredsTypeQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .dashboards(params2)
        ['embed-url#creds-type'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdDashboardsDashboardIdEmbedUrlCredsType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['dashboards']>['embed-url#creds-type']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['dashboards']>['embed-url#creds-type']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.accounts>['dashboards']
              >['embed-url#creds-type']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDashboardsDashboardIdEmbedUrlCredsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['dashboards']>['embed-url#creds-type']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountsAwsAccountIdDashboardsDashboardIdEmbedUrlCredsTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdDashboardsDashboardIdEmbedUrlCredsType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['dashboards']>['embed-url#creds-type']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['dashboards']>['embed-url#creds-type']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.accounts>['dashboards']
              >['embed-url#creds-type']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDashboardsDashboardIdEmbedUrlCredsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['dashboards']>['embed-url#creds-type']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdDashboardsDashboardIdEmbedUrlCredsTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdSessionEmbedUrlQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['session-embed-url']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{AwsAccountId}/session-embed-url', params, keyArgs] as const
}

export function getAccountsAwsAccountIdSessionEmbedUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['session-embed-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['session-embed-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['session-embed-url']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['session-embed-url']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdSessionEmbedUrlQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdSessionEmbedUrlQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        ['session-embed-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdSessionEmbedUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['session-embed-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['session-embed-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['session-embed-url']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdSessionEmbedUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['session-embed-url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdSessionEmbedUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdSessionEmbedUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['session-embed-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['session-embed-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['session-embed-url']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdSessionEmbedUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['session-embed-url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdSessionEmbedUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdAnalysesQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['analyses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{AwsAccountId}/analyses', params, keyArgs] as const
}

export function getAccountsAwsAccountIdAnalysesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['analyses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['analyses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['analyses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['analyses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdAnalysesQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdAnalysesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .analyses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdAnalyses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['analyses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['analyses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['analyses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdAnalysesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['analyses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdAnalysesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdAnalyses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['analyses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['analyses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['analyses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdAnalysesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['analyses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdAnalysesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdDashboardsDashboardIdVersionsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/dashboards/{DashboardId}/versions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdDashboardsDashboardIdVersionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdDashboardsDashboardIdVersionsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdDashboardsDashboardIdVersionsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .dashboards(params2)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdDashboardsDashboardIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDashboardsDashboardIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdDashboardsDashboardIdVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdDashboardsDashboardIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDashboardsDashboardIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdDashboardsDashboardIdVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdDashboardsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['dashboards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{AwsAccountId}/dashboards', params, keyArgs] as const
}

export function getAccountsAwsAccountIdDashboardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['dashboards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['dashboards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['dashboards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['dashboards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdDashboardsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdDashboardsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .dashboards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdDashboards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['dashboards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['dashboards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['dashboards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDashboardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['dashboards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdDashboardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdDashboards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['dashboards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['dashboards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['dashboards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDashboardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['dashboards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdDashboardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdFoldersFolderIdMembersQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['folders']>['members']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/folders/{FolderId}/members',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdFoldersFolderIdMembersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['folders']>['members']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdFoldersFolderIdMembersQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdFoldersFolderIdMembersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .folders(params2)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdFoldersFolderIdMembers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdFoldersFolderIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['folders']>['members']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdFoldersFolderIdMembersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdFoldersFolderIdMembers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['folders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['folders']>['members']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdFoldersFolderIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['folders']>['members']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdFoldersFolderIdMembersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdFoldersQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['folders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{AwsAccountId}/folders', params, keyArgs] as const
}

export function getAccountsAwsAccountIdFoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['folders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['folders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdFoldersQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdFoldersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .folders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['folders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdFoldersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['folders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdFoldersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
    >['members']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups/{GroupName}/members',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
        >['members']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
        >['members']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
    >['members']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
          >['members']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        .groups(params3)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
        >['members']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
        >['members']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
              >['members']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
      >['members']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
        >['members']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
        >['members']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
              >['members']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups']
      >['members']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/iam-policy-assignments',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.accounts>['namespaces']
        >['iam-policy-assignments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.accounts>['namespaces']
        >['iam-policy-assignments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.accounts>['namespaces']
          >['iam-policy-assignments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        ['iam-policy-assignments'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.accounts>['namespaces']
        >['iam-policy-assignments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.accounts>['namespaces']
        >['iam-policy-assignments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.accounts>['namespaces']
              >['iam-policy-assignments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.accounts>['namespaces']
        >['iam-policy-assignments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.accounts>['namespaces']
        >['iam-policy-assignments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.accounts>['namespaces']
              >['iam-policy-assignments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['namespaces']>['iam-policy-assignments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameIamPolicyAssignmentsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
    >['iam-policy-assignments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/users/{UserName}/iam-policy-assignments',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameIamPolicyAssignmentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
        >['iam-policy-assignments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
        >['iam-policy-assignments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
    >['iam-policy-assignments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
          >['iam-policy-assignments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameIamPolicyAssignmentsQueryKey
    >
  >({
    queryKey: getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameIamPolicyAssignmentsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        .users(params3)
        ['iam-policy-assignments'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdNamespacesNamespaceUsersUserNameIamPolicyAssignments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
        >['iam-policy-assignments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
        >['iam-policy-assignments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
              >['iam-policy-assignments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameIamPolicyAssignmentsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
      >['iam-policy-assignments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameIamPolicyAssignmentsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdNamespacesNamespaceUsersUserNameIamPolicyAssignments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
        >['iam-policy-assignments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
        >['iam-policy-assignments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
              >['iam-policy-assignments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameIamPolicyAssignmentsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
      >['iam-policy-assignments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameIamPolicyAssignmentsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdDataSetsDataSetIdIngestionsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/data-sets/{DataSetId}/ingestions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdDataSetsDataSetIdIngestionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdIngestionsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdDataSetsDataSetIdIngestionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        ['data-sets'](params2)
        .ingestions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdDataSetsDataSetIdIngestions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdIngestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdDataSetsDataSetIdIngestionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdDataSetsDataSetIdIngestions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['data-sets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdDataSetsDataSetIdIngestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['data-sets']>['ingestions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdDataSetsDataSetIdIngestionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdNamespacesQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['namespaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{AwsAccountId}/namespaces', params, keyArgs] as const
}

export function getAccountsAwsAccountIdNamespacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['namespaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['namespaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['namespaces']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['namespaces']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdNamespacesQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdNamespacesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdNamespaces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['namespaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['namespaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['namespaces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdNamespacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['namespaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdNamespacesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdNamespaces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['namespaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['namespaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['namespaces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdNamespacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['namespaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdNamespacesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getResourcesResourceArnTagsQueryKey(
  params: Parameters<typeof client.resources>[0],
) {
  return ['resources', '/resources/{ResourceArn}/tags', params] as const
}

export function getResourcesResourceArnTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: Parameters<ReturnType<typeof client.resources>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesResourceArnTagsQueryKey>
  >({
    queryKey: getResourcesResourceArnTagsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .resources(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesResourceArnTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesResourceArnTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getResourcesResourceArnTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourcesResourceArnTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesResourceArnTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getResourcesResourceArnTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostResourcesResourceArnTagsMutationKey() {
  return ['resources', '/resources/{ResourceArn}/tags', 'POST'] as const
}

export function getPostResourcesResourceArnTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.resources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.resources>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.resources>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResourcesResourceArnTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResourcesResourceArnTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.resources>['tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.resources>['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResourcesResourceArnTagsMutationOptions<TError, TOnMutateResult>(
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

export function getAccountsAwsAccountIdTemplatesTemplateIdAliasesQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/templates/{TemplateId}/aliases',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdTemplatesTemplateIdAliasesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdTemplatesTemplateIdAliasesQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdTemplatesTemplateIdAliasesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .templates(params2)
        .aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdTemplatesTemplateIdAliases<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdTemplatesTemplateIdAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdTemplatesTemplateIdAliasesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdTemplatesTemplateIdAliases<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdTemplatesTemplateIdAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['templates']>['aliases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdTemplatesTemplateIdAliasesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdTemplatesTemplateIdVersionsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['templates']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/templates/{TemplateId}/versions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdTemplatesTemplateIdVersionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['templates']>['versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['versions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdTemplatesTemplateIdVersionsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdTemplatesTemplateIdVersionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .templates(params2)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdTemplatesTemplateIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['templates']>['versions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdTemplatesTemplateIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['templates']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdTemplatesTemplateIdVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdTemplatesTemplateIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['templates']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['templates']>['versions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdTemplatesTemplateIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['templates']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdTemplatesTemplateIdVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdTemplatesQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{AwsAccountId}/templates', params, keyArgs] as const
}

export function getAccountsAwsAccountIdTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['templates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdTemplatesQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdTemplatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdThemesThemeIdAliasesQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/themes/{ThemeId}/aliases',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdThemesThemeIdAliasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdThemesThemeIdAliasesQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdThemesThemeIdAliasesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .themes(params2)
        .aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdThemesThemeIdAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdThemesThemeIdAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdThemesThemeIdAliasesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdThemesThemeIdAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdThemesThemeIdAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['themes']>['aliases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdThemesThemeIdAliasesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdThemesThemeIdVersionsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['themes']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/themes/{ThemeId}/versions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdThemesThemeIdVersionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['themes']>['versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['versions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdThemesThemeIdVersionsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdThemesThemeIdVersionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .themes(params2)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdThemesThemeIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdThemesThemeIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['themes']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdThemesThemeIdVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdThemesThemeIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['themes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['themes']>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdThemesThemeIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['themes']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdThemesThemeIdVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdThemesQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['themes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{AwsAccountId}/themes', params, keyArgs] as const
}

export function getAccountsAwsAccountIdThemesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['themes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['themes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['themes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['themes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdThemesQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdThemesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .themes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdThemes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['themes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['themes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['themes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdThemesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['themes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdThemesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdThemes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['themes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['themes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['themes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdThemesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['themes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdThemesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameGroupsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
    >['groups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/users/{UserName}/groups',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameGroupsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
        >['groups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
        >['groups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
    >['groups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
          >['groups']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameGroupsQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameGroupsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        .users(params3)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdNamespacesNamespaceUsersUserNameGroups<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
        >['groups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
        >['groups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
              >['groups']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
      >['groups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameGroupsQueryOptions<TData, TError>(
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

export function useSuspenseAccountsAwsAccountIdNamespacesNamespaceUsersUserNameGroups<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
        >['groups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
        >['groups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
              >['groups']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']
      >['groups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameGroupsQueryOptions<TData, TError>(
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

export function getAccountsAwsAccountIdNamespacesNamespaceUsersQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/users',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAwsAccountIdNamespacesNamespaceUsersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceUsersQueryKey>
  >({
    queryKey: getAccountsAwsAccountIdNamespacesNamespaceUsersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAwsAccountIdNamespacesNamespaceUsers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceUsersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAwsAccountIdNamespacesNamespaceUsers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAwsAccountIdNamespacesNamespaceUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAwsAccountIdNamespacesNamespaceUsersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsAwsAccountIdNamespacesNamespaceUsersMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/namespaces/{Namespace}/users', 'POST'] as const
}

export function getPostAccountsAwsAccountIdNamespacesNamespaceUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdNamespacesNamespaceUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        .users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdNamespacesNamespaceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['users']['post']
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
  const mutationDefaults = getPostAccountsAwsAccountIdNamespacesNamespaceUsersMutationOptions<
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

export function getPostAccountsAwsAccountIdRestoreAnalysesAnalysisIdMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/restore/analyses/{AnalysisId}', 'POST'] as const
}

export function getPostAccountsAwsAccountIdRestoreAnalysesAnalysisIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['restore']['analyses']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['restore']['analyses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['restore']['analyses']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['restore']['analyses']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['restore']['analyses']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdRestoreAnalysesAnalysisIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .restore.analyses(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdRestoreAnalysesAnalysisId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['restore']['analyses']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['restore']['analyses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['restore']['analyses']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['restore']['analyses']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['restore']['analyses']>['post']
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
  const mutationDefaults = getPostAccountsAwsAccountIdRestoreAnalysesAnalysisIdMutationOptions<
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

export function getPostAccountsAwsAccountIdSearchAnalysesMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/search/analyses', 'POST'] as const
}

export function getPostAccountsAwsAccountIdSearchAnalysesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['search']['analyses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['search']['analyses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['search']['analyses']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['search']['analyses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdSearchAnalysesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).search.analyses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdSearchAnalyses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['search']['analyses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['search']['analyses']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['search']['analyses']['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['search']['analyses']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAwsAccountIdSearchAnalysesMutationOptions<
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

export function getPostAccountsAwsAccountIdSearchDashboardsMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/search/dashboards', 'POST'] as const
}

export function getPostAccountsAwsAccountIdSearchDashboardsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['search']['dashboards']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['search']['dashboards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['search']['dashboards']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['search']['dashboards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdSearchDashboardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).search.dashboards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdSearchDashboards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['search']['dashboards']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['search']['dashboards']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['search']['dashboards']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.accounts>['search']['dashboards']['post']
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
  const mutationDefaults = getPostAccountsAwsAccountIdSearchDashboardsMutationOptions<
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

export function getPostAccountsAwsAccountIdSearchDataSetsMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/search/data-sets', 'POST'] as const
}

export function getPostAccountsAwsAccountIdSearchDataSetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['search']['data-sets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['search']['data-sets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['search']['data-sets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['search']['data-sets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdSearchDataSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).search['data-sets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdSearchDataSets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['search']['data-sets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['search']['data-sets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['search']['data-sets']['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['search']['data-sets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAwsAccountIdSearchDataSetsMutationOptions<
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

export function getPostAccountsAwsAccountIdSearchDataSourcesMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/search/data-sources', 'POST'] as const
}

export function getPostAccountsAwsAccountIdSearchDataSourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['search']['data-sources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['search']['data-sources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['search']['data-sources']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['search']['data-sources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdSearchDataSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .search['data-sources'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdSearchDataSources<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['search']['data-sources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['search']['data-sources']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['search']['data-sources']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.accounts>['search']['data-sources']['post']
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
  const mutationDefaults = getPostAccountsAwsAccountIdSearchDataSourcesMutationOptions<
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

export function getPostAccountsAwsAccountIdSearchFoldersMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/search/folders', 'POST'] as const
}

export function getPostAccountsAwsAccountIdSearchFoldersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['search']['folders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['search']['folders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['search']['folders']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['search']['folders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdSearchFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).search.folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdSearchFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['search']['folders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['search']['folders']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['search']['folders']['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['search']['folders']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAwsAccountIdSearchFoldersMutationOptions<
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

export function getPostAccountsAwsAccountIdNamespacesNamespaceGroupsSearchMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups-search',
    'POST',
  ] as const
}

export function getPostAccountsAwsAccountIdNamespacesNamespaceGroupsSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups-search']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups-search']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups-search']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups-search']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAwsAccountIdNamespacesNamespaceGroupsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .namespaces(params2)
        ['groups-search'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAwsAccountIdNamespacesNamespaceGroupsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups-search']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups-search']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups-search']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['namespaces']>['groups-search']['post']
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
    getPostAccountsAwsAccountIdNamespacesNamespaceGroupsSearchMutationOptions<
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

export function getDeleteResourcesResourceArnTagsKeysMutationKey() {
  return ['resources', '/resources/{ResourceArn}/tags#keys', 'DELETE'] as const
}

export function getDeleteResourcesResourceArnTagsKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags#keys']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.resources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['tags#keys']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.resources>['tags#keys']['delete']>[0]
      options: Parameters<ReturnType<typeof client.resources>['tags#keys']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteResourcesResourceArnTagsKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources(params)['tags#keys'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteResourcesResourceArnTagsKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags#keys']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources>['tags#keys']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.resources>['tags#keys']['delete']>[0]
          options: Parameters<ReturnType<typeof client.resources>['tags#keys']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteResourcesResourceArnTagsKeysMutationOptions<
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

export function getPutAccountsAwsAccountIdDashboardsDashboardIdVersionsVersionNumberMutationKey() {
  return [
    'accounts',
    '/accounts/{AwsAccountId}/dashboards/{DashboardId}/versions/{VersionNumber}',
    'PUT',
  ] as const
}

export function getPutAccountsAwsAccountIdDashboardsDashboardIdVersionsVersionNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdDashboardsDashboardIdVersionsVersionNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .dashboards(params2)
        .versions(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdDashboardsDashboardIdVersionsVersionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['dashboards']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['dashboards']>['versions']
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
    getPutAccountsAwsAccountIdDashboardsDashboardIdVersionsVersionNumberMutationOptions<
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

export function getPutAccountsAwsAccountIdPublicSharingSettingsMutationKey() {
  return ['accounts', '/accounts/{AwsAccountId}/public-sharing-settings', 'PUT'] as const
}

export function getPutAccountsAwsAccountIdPublicSharingSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['public-sharing-settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['public-sharing-settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['public-sharing-settings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['public-sharing-settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAwsAccountIdPublicSharingSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['public-sharing-settings'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAwsAccountIdPublicSharingSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['public-sharing-settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['public-sharing-settings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['public-sharing-settings']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.accounts>['public-sharing-settings']['put']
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
  const mutationDefaults = getPutAccountsAwsAccountIdPublicSharingSettingsMutationOptions<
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
