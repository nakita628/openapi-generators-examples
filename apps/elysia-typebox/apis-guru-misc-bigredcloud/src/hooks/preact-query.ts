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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1AccountsQueryKey() {
  return ['v1', '/v1/accounts'] as const
}

export function getV1AccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountsQueryKey>
  >({
    queryKey: getV1AccountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Accounts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Accounts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AnalysisCategoriesQueryKey() {
  return ['v1', '/v1/analysisCategories'] as const
}

export function getV1AnalysisCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.analysisCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.analysisCategories.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.analysisCategories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.analysisCategories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AnalysisCategoriesQueryKey>
  >({
    queryKey: getV1AnalysisCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.analysisCategories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AnalysisCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.analysisCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.analysisCategories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.analysisCategories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AnalysisCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.analysisCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AnalysisCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AnalysisCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.analysisCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.analysisCategories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.analysisCategories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AnalysisCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.analysisCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AnalysisCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1BankAccountsQueryKey() {
  return ['v1', '/v1/bankAccounts'] as const
}

export function getV1BankAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.bankAccounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bankAccounts.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.bankAccounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.bankAccounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1BankAccountsQueryKey>
  >({
    queryKey: getV1BankAccountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.bankAccounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BankAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.bankAccounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bankAccounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.bankAccounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BankAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.bankAccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BankAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BankAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.bankAccounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bankAccounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.bankAccounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BankAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.bankAccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BankAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1BankAccountsMutationKey() {
  return ['v1', '/v1/bankAccounts', 'POST'] as const
}

export function getPostV1BankAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bankAccounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.bankAccounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.bankAccounts.post>[0]
      options?: Parameters<typeof client.v1.bankAccounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BankAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bankAccounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BankAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bankAccounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.bankAccounts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.bankAccounts.post>[0]
          options?: Parameters<typeof client.v1.bankAccounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BankAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1BankAccountsBatchMutationKey() {
  return ['v1', '/v1/bankAccounts/batch', 'PUT'] as const
}

export function getPutV1BankAccountsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bankAccounts.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.bankAccounts.batch.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.bankAccounts.batch.put>[0]
      options?: Parameters<typeof client.v1.bankAccounts.batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BankAccountsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bankAccounts.batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1BankAccountsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bankAccounts.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.bankAccounts.batch.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.bankAccounts.batch.put>[0]
          options?: Parameters<typeof client.v1.bankAccounts.batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1BankAccountsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BankAccountsIdQueryKey(params: Parameters<typeof client.v1.bankAccounts>[0]) {
  return ['v1', '/v1/bankAccounts/{id}', params] as const
}

export function getV1BankAccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bankAccounts>[0],
  options?: Parameters<ReturnType<typeof client.v1.bankAccounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BankAccountsIdQueryKey>
  >({
    queryKey: getV1BankAccountsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .bankAccounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BankAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bankAccounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BankAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bankAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BankAccountsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BankAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bankAccounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BankAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bankAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BankAccountsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1BankAccountsIdMutationKey() {
  return ['v1', '/v1/bankAccounts/{id}', 'PUT'] as const
}

export function getPutV1BankAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.bankAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.bankAccounts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.bankAccounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BankAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bankAccounts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1BankAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bankAccounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.bankAccounts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.bankAccounts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1BankAccountsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1BankAccountsIdMutationKey() {
  return ['v1', '/v1/bankAccounts/{id}', 'DELETE'] as const
}

export function getDeleteV1BankAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.bankAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.bankAccounts>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.bankAccounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BankAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bankAccounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BankAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bankAccounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.bankAccounts>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v1.bankAccounts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1BankAccountsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BookTranTypesQueryKey() {
  return ['v1', '/v1/bookTranTypes'] as const
}

export function getV1BookTranTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.bookTranTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bookTranTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.bookTranTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.bookTranTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1BookTranTypesQueryKey>
  >({
    queryKey: getV1BookTranTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.bookTranTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BookTranTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.bookTranTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bookTranTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.bookTranTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BookTranTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.bookTranTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BookTranTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BookTranTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.bookTranTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bookTranTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.bookTranTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BookTranTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.bookTranTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BookTranTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1CashPaymentsQueryKey() {
  return ['v1', '/v1/cashPayments'] as const
}

export function getV1CashPaymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.cashPayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cashPayments.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.cashPayments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.cashPayments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CashPaymentsQueryKey>
  >({
    queryKey: getV1CashPaymentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.cashPayments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1CashPayments<
  TData = Extract<Awaited<ReturnType<typeof client.v1.cashPayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cashPayments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.cashPayments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CashPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.cashPayments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CashPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1CashPayments<
  TData = Extract<Awaited<ReturnType<typeof client.v1.cashPayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cashPayments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.cashPayments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CashPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.cashPayments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CashPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1CashPaymentsMutationKey() {
  return ['v1', '/v1/cashPayments', 'POST'] as const
}

export function getPostV1CashPaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cashPayments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.cashPayments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.cashPayments.post>[0]
      options?: Parameters<typeof client.v1.cashPayments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CashPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cashPayments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CashPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cashPayments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.cashPayments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.cashPayments.post>[0]
          options?: Parameters<typeof client.v1.cashPayments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CashPaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1CashPaymentsBatchMutationKey() {
  return ['v1', '/v1/cashPayments/batch', 'PUT'] as const
}

export function getPutV1CashPaymentsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cashPayments.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.cashPayments.batch.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.cashPayments.batch.put>[0]
      options?: Parameters<typeof client.v1.cashPayments.batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CashPaymentsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cashPayments.batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1CashPaymentsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cashPayments.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.cashPayments.batch.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.cashPayments.batch.put>[0]
          options?: Parameters<typeof client.v1.cashPayments.batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1CashPaymentsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CashPaymentsIdQueryKey(params: Parameters<typeof client.v1.cashPayments>[0]) {
  return ['v1', '/v1/cashPayments/{id}', params] as const
}

export function getV1CashPaymentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cashPayments>[0],
  options?: Parameters<ReturnType<typeof client.v1.cashPayments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CashPaymentsIdQueryKey>
  >({
    queryKey: getV1CashPaymentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .cashPayments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CashPaymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cashPayments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CashPaymentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.cashPayments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CashPaymentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1CashPaymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cashPayments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CashPaymentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.cashPayments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CashPaymentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1CashPaymentsIdMutationKey() {
  return ['v1', '/v1/cashPayments/{id}', 'PUT'] as const
}

export function getPutV1CashPaymentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.cashPayments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.cashPayments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.cashPayments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CashPaymentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cashPayments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1CashPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.cashPayments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.cashPayments>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.cashPayments>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1CashPaymentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1CashPaymentsIdMutationKey() {
  return ['v1', '/v1/cashPayments/{id}', 'DELETE'] as const
}

export function getDeleteV1CashPaymentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.cashPayments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.cashPayments>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.cashPayments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CashPaymentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cashPayments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1CashPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.cashPayments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.cashPayments>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v1.cashPayments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1CashPaymentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CashReceiptsQueryKey() {
  return ['v1', '/v1/cashReceipts'] as const
}

export function getV1CashReceiptsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.cashReceipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cashReceipts.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.cashReceipts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.cashReceipts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CashReceiptsQueryKey>
  >({
    queryKey: getV1CashReceiptsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.cashReceipts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1CashReceipts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.cashReceipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cashReceipts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.cashReceipts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CashReceiptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.cashReceipts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CashReceiptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1CashReceipts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.cashReceipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cashReceipts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.cashReceipts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CashReceiptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.cashReceipts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CashReceiptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1CashReceiptsMutationKey() {
  return ['v1', '/v1/cashReceipts', 'POST'] as const
}

export function getPostV1CashReceiptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cashReceipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.cashReceipts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.cashReceipts.post>[0]
      options?: Parameters<typeof client.v1.cashReceipts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CashReceiptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cashReceipts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CashReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cashReceipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.cashReceipts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.cashReceipts.post>[0]
          options?: Parameters<typeof client.v1.cashReceipts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CashReceiptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1CashReceiptsBatchMutationKey() {
  return ['v1', '/v1/cashReceipts/batch', 'PUT'] as const
}

export function getPutV1CashReceiptsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cashReceipts.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.cashReceipts.batch.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.cashReceipts.batch.put>[0]
      options?: Parameters<typeof client.v1.cashReceipts.batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CashReceiptsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cashReceipts.batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1CashReceiptsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cashReceipts.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.cashReceipts.batch.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.cashReceipts.batch.put>[0]
          options?: Parameters<typeof client.v1.cashReceipts.batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1CashReceiptsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CashReceiptsIdQueryKey(params: Parameters<typeof client.v1.cashReceipts>[0]) {
  return ['v1', '/v1/cashReceipts/{id}', params] as const
}

export function getV1CashReceiptsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cashReceipts>[0],
  options?: Parameters<ReturnType<typeof client.v1.cashReceipts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CashReceiptsIdQueryKey>
  >({
    queryKey: getV1CashReceiptsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .cashReceipts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CashReceiptsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cashReceipts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CashReceiptsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.cashReceipts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CashReceiptsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1CashReceiptsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cashReceipts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CashReceiptsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.cashReceipts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CashReceiptsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1CashReceiptsIdMutationKey() {
  return ['v1', '/v1/cashReceipts/{id}', 'PUT'] as const
}

export function getPutV1CashReceiptsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.cashReceipts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.cashReceipts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.cashReceipts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CashReceiptsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cashReceipts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1CashReceiptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.cashReceipts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.cashReceipts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.cashReceipts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1CashReceiptsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1CashReceiptsIdMutationKey() {
  return ['v1', '/v1/cashReceipts/{id}', 'DELETE'] as const
}

export function getDeleteV1CashReceiptsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.cashReceipts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.cashReceipts>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.cashReceipts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CashReceiptsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cashReceipts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1CashReceiptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.cashReceipts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.cashReceipts>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v1.cashReceipts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1CashReceiptsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CategoryTypesQueryKey() {
  return ['v1', '/v1/categoryTypes'] as const
}

export function getV1CategoryTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.categoryTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.categoryTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.categoryTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.categoryTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CategoryTypesQueryKey>
  >({
    queryKey: getV1CategoryTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.categoryTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1CategoryTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.categoryTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.categoryTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.categoryTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CategoryTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.categoryTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CategoryTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1CategoryTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.categoryTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.categoryTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.categoryTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CategoryTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.categoryTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CategoryTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1CompanySettingsQueryKey() {
  return ['v1', '/v1/companySettings'] as const
}

export function getV1CompanySettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.companySettings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.companySettings.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.companySettings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.companySettings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CompanySettingsQueryKey>
  >({
    queryKey: getV1CompanySettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.companySettings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1CompanySettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.companySettings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.companySettings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.companySettings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CompanySettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.companySettings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CompanySettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1CompanySettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.companySettings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.companySettings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.companySettings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CompanySettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.companySettings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CompanySettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1CompanySetupConfigQueryKey() {
  return ['v1', '/v1/companySetupConfig'] as const
}

export function getV1CompanySetupConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.companySetupConfig.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.companySetupConfig.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.companySetupConfig.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.companySetupConfig.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CompanySetupConfigQueryKey>
  >({
    queryKey: getV1CompanySetupConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.companySetupConfig.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1CompanySetupConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.companySetupConfig.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.companySetupConfig.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.companySetupConfig.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CompanySetupConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.companySetupConfig.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CompanySetupConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1CompanySetupConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.companySetupConfig.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.companySetupConfig.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.companySetupConfig.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CompanySetupConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.companySetupConfig.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CompanySetupConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1CompanySetupConfigGetCompanyOptionsQueryKey() {
  return ['v1', '/v1/companySetupConfig/getCompanyOptions'] as const
}

export function getV1CompanySetupConfigGetCompanyOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.companySetupConfig.getCompanyOptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.companySetupConfig.getCompanyOptions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.companySetupConfig.getCompanyOptions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.companySetupConfig.getCompanyOptions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CompanySetupConfigGetCompanyOptionsQueryKey>
  >({
    queryKey: getV1CompanySetupConfigGetCompanyOptionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.companySetupConfig.getCompanyOptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1CompanySetupConfigGetCompanyOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.companySetupConfig.getCompanyOptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.companySetupConfig.getCompanyOptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.companySetupConfig.getCompanyOptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CompanySetupConfigGetCompanyOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.companySetupConfig.getCompanyOptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CompanySetupConfigGetCompanyOptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CompanySetupConfigGetCompanyOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.companySetupConfig.getCompanyOptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.companySetupConfig.getCompanyOptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.companySetupConfig.getCompanyOptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CompanySetupConfigGetCompanyOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.companySetupConfig.getCompanyOptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CompanySetupConfigGetCompanyOptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1CompanySetupConfigGetFinancialYearQueryKey() {
  return ['v1', '/v1/companySetupConfig/getFinancialYear'] as const
}

export function getV1CompanySetupConfigGetFinancialYearQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.companySetupConfig.getFinancialYear.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.companySetupConfig.getFinancialYear.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.companySetupConfig.getFinancialYear.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.companySetupConfig.getFinancialYear.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CompanySetupConfigGetFinancialYearQueryKey>
  >({
    queryKey: getV1CompanySetupConfigGetFinancialYearQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.companySetupConfig.getFinancialYear.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1CompanySetupConfigGetFinancialYear<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.companySetupConfig.getFinancialYear.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.companySetupConfig.getFinancialYear.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.companySetupConfig.getFinancialYear.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CompanySetupConfigGetFinancialYearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.companySetupConfig.getFinancialYear.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CompanySetupConfigGetFinancialYearQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CompanySetupConfigGetFinancialYear<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.companySetupConfig.getFinancialYear.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.companySetupConfig.getFinancialYear.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.companySetupConfig.getFinancialYear.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CompanySetupConfigGetFinancialYearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.companySetupConfig.getFinancialYear.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CompanySetupConfigGetFinancialYearQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1CustomersQueryKey() {
  return ['v1', '/v1/customers'] as const
}

export function getV1CustomersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.customers.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.customers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.customers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CustomersQueryKey>
  >({
    queryKey: getV1CustomersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Customers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Customers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1CustomersMutationKey() {
  return ['v1', '/v1/customers', 'POST'] as const
}

export function getPostV1CustomersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.customers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.customers.post>[0]
      options?: Parameters<typeof client.v1.customers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.customers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.customers.post>[0]
          options?: Parameters<typeof client.v1.customers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CustomersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1CustomersBatchMutationKey() {
  return ['v1', '/v1/customers/batch', 'PUT'] as const
}

export function getPutV1CustomersBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.customers.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.customers.batch.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.customers.batch.put>[0]
      options?: Parameters<typeof client.v1.customers.batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CustomersBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.customers.batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1CustomersBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.customers.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.customers.batch.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.customers.batch.put>[0]
          options?: Parameters<typeof client.v1.customers.batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1CustomersBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CustomersIdQueryKey(
  params: Parameters<typeof client.v1.customers>[0],
  options?: Parameters<ReturnType<typeof client.v1.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/customers/{id}', params, keyArgs] as const
}

export function getV1CustomersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customers>[0],
  options?: Parameters<ReturnType<typeof client.v1.customers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.customers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CustomersIdQueryKey>
  >({
    queryKey: getV1CustomersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .customers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CustomersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CustomersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CustomersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1CustomersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CustomersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CustomersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1CustomersIdMutationKey() {
  return ['v1', '/v1/customers/{id}', 'PUT'] as const
}

export function getPutV1CustomersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.customers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.customers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.customers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CustomersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.customers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1CustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.customers>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.customers>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.customers>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1CustomersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1CustomersIdMutationKey() {
  return ['v1', '/v1/customers/{id}', 'DELETE'] as const
}

export function getDeleteV1CustomersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.customers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.customers>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.customers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CustomersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.customers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1CustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.customers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.customers>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v1.customers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1CustomersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CustomersItemIdAccountTransQueryKey(
  params: Parameters<typeof client.v1.customers>[0],
) {
  return ['v1', '/v1/customers/{itemId}/accountTrans', params] as const
}

export function getV1CustomersItemIdAccountTransQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['accountTrans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['accountTrans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customers>[0],
  options?: Parameters<ReturnType<typeof client.v1.customers>['accountTrans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.customers>['accountTrans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CustomersItemIdAccountTransQueryKey>
  >({
    queryKey: getV1CustomersItemIdAccountTransQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .customers(params)
        .accountTrans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CustomersItemIdAccountTrans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['accountTrans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['accountTrans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.customers>['accountTrans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CustomersItemIdAccountTransQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.customers>['accountTrans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CustomersItemIdAccountTransQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CustomersItemIdAccountTrans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['accountTrans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['accountTrans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.customers>['accountTrans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CustomersItemIdAccountTransQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.customers>['accountTrans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CustomersItemIdAccountTransQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1CustomersItemIdOpeningBalanceQueryKey(
  params: Parameters<typeof client.v1.customers>[0],
) {
  return ['v1', '/v1/customers/{itemId}/openingBalance', params] as const
}

export function getV1CustomersItemIdOpeningBalanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['openingBalance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['openingBalance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customers>[0],
  options?: Parameters<ReturnType<typeof client.v1.customers>['openingBalance']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.customers>['openingBalance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CustomersItemIdOpeningBalanceQueryKey>
  >({
    queryKey: getV1CustomersItemIdOpeningBalanceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .customers(params)
        .openingBalance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CustomersItemIdOpeningBalance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['openingBalance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['openingBalance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.customers>['openingBalance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CustomersItemIdOpeningBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.customers>['openingBalance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CustomersItemIdOpeningBalanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CustomersItemIdOpeningBalance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['openingBalance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['openingBalance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.customers>['openingBalance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CustomersItemIdOpeningBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.customers>['openingBalance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CustomersItemIdOpeningBalanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1CustomersItemIdOpeningBalanceListQueryKey(
  params: Parameters<typeof client.v1.customers>[0],
) {
  return ['v1', '/v1/customers/{itemId}/openingBalanceList', params] as const
}

export function getV1CustomersItemIdOpeningBalanceListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['openingBalanceList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customers>['openingBalanceList']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customers>[0],
  options?: Parameters<ReturnType<typeof client.v1.customers>['openingBalanceList']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.customers>['openingBalanceList']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CustomersItemIdOpeningBalanceListQueryKey>
  >({
    queryKey: getV1CustomersItemIdOpeningBalanceListQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .customers(params)
        .openingBalanceList.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CustomersItemIdOpeningBalanceList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['openingBalanceList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customers>['openingBalanceList']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.customers>['openingBalanceList']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CustomersItemIdOpeningBalanceListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.customers>['openingBalanceList']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CustomersItemIdOpeningBalanceListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CustomersItemIdOpeningBalanceList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['openingBalanceList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customers>['openingBalanceList']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.customers>['openingBalanceList']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CustomersItemIdOpeningBalanceListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.customers>['openingBalanceList']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CustomersItemIdOpeningBalanceListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1CustomersItemIdQuotesQueryKey(
  params: Parameters<typeof client.v1.customers>[0],
) {
  return ['v1', '/v1/customers/{itemId}/quotes', params] as const
}

export function getV1CustomersItemIdQuotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['quotes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customers>[0],
  options?: Parameters<ReturnType<typeof client.v1.customers>['quotes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.customers>['quotes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CustomersItemIdQuotesQueryKey>
  >({
    queryKey: getV1CustomersItemIdQuotesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .customers(params)
        .quotes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CustomersItemIdQuotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['quotes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.customers>['quotes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CustomersItemIdQuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.customers>['quotes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CustomersItemIdQuotesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CustomersItemIdQuotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customers>['quotes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.customers>['quotes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CustomersItemIdQuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.customers>['quotes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CustomersItemIdQuotesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1EmailSendEmailStatementMutationKey() {
  return ['v1', '/v1/email/sendEmailStatement', 'POST'] as const
}

export function getPostV1EmailSendEmailStatementMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.email.sendEmailStatement.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.email.sendEmailStatement.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.email.sendEmailStatement.post>[0]
      options?: Parameters<typeof client.v1.email.sendEmailStatement.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EmailSendEmailStatementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email.sendEmailStatement.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EmailSendEmailStatement<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.email.sendEmailStatement.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.email.sendEmailStatement.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.email.sendEmailStatement.post>[0]
          options?: Parameters<typeof client.v1.email.sendEmailStatement.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1EmailSendEmailStatementMutationOptions<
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

export function getPostV1EmailSendQuoteMutationKey() {
  return ['v1', '/v1/email/sendQuote', 'POST'] as const
}

export function getPostV1EmailSendQuoteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.sendQuote.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.email.sendQuote.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.email.sendQuote.post>[0]
      options?: Parameters<typeof client.v1.email.sendQuote.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EmailSendQuoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email.sendQuote.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EmailSendQuote<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.sendQuote.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.email.sendQuote.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.email.sendQuote.post>[0]
          options?: Parameters<typeof client.v1.email.sendQuote.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1EmailSendQuoteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1EmailSendSalesInvoiceMutationKey() {
  return ['v1', '/v1/email/sendSalesInvoice', 'POST'] as const
}

export function getPostV1EmailSendSalesInvoiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.email.sendSalesInvoice.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.email.sendSalesInvoice.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.email.sendSalesInvoice.post>[0]
      options?: Parameters<typeof client.v1.email.sendSalesInvoice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EmailSendSalesInvoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email.sendSalesInvoice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EmailSendSalesInvoice<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.email.sendSalesInvoice.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.email.sendSalesInvoice.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.email.sendSalesInvoice.post>[0]
          options?: Parameters<typeof client.v1.email.sendSalesInvoice.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1EmailSendSalesInvoiceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OwnerTypeGroupsQueryKey() {
  return ['v1', '/v1/ownerTypeGroups'] as const
}

export function getV1OwnerTypeGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.ownerTypeGroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ownerTypeGroups.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.ownerTypeGroups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ownerTypeGroups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OwnerTypeGroupsQueryKey>
  >({
    queryKey: getV1OwnerTypeGroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.ownerTypeGroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1OwnerTypeGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.ownerTypeGroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ownerTypeGroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.ownerTypeGroups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OwnerTypeGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.ownerTypeGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1OwnerTypeGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1OwnerTypeGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.ownerTypeGroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ownerTypeGroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.ownerTypeGroups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OwnerTypeGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.ownerTypeGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1OwnerTypeGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1OwnerTypesQueryKey() {
  return ['v1', '/v1/ownerTypes'] as const
}

export function getV1OwnerTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.ownerTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ownerTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.ownerTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ownerTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OwnerTypesQueryKey>
  >({
    queryKey: getV1OwnerTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.ownerTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1OwnerTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.ownerTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ownerTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.ownerTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OwnerTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.ownerTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1OwnerTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1OwnerTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.ownerTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ownerTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.ownerTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OwnerTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.ownerTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1OwnerTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PaymentsQueryKey() {
  return ['v1', '/v1/payments'] as const
}

export function getV1PaymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.payments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentsQueryKey>
  >({
    queryKey: getV1PaymentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Payments<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Payments<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PaymentsMutationKey() {
  return ['v1', '/v1/payments', 'POST'] as const
}

export function getPostV1PaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.payments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.payments.post>[0]
      options?: Parameters<typeof client.v1.payments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Payments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.payments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.payments.post>[0]
          options?: Parameters<typeof client.v1.payments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1PaymentsBatchMutationKey() {
  return ['v1', '/v1/payments/batch', 'PUT'] as const
}

export function getPutV1PaymentsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.payments.batch.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.payments.batch.put>[0]
      options?: Parameters<typeof client.v1.payments.batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PaymentsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payments.batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PaymentsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.payments.batch.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.payments.batch.put>[0]
          options?: Parameters<typeof client.v1.payments.batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PaymentsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PaymentsIdQueryKey(params: Parameters<typeof client.v1.payments>[0]) {
  return ['v1', '/v1/payments/{id}', params] as const
}

export function getV1PaymentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments>[0],
  options?: Parameters<ReturnType<typeof client.v1.payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentsIdQueryKey>
  >({
    queryKey: getV1PaymentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .payments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PaymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PaymentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PaymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PaymentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1PaymentsIdMutationKey() {
  return ['v1', '/v1/payments/{id}', 'PUT'] as const
}

export function getPutV1PaymentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.payments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.payments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PaymentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.payments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payments>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.payments>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.payments>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PaymentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1PaymentsIdMutationKey() {
  return ['v1', '/v1/payments/{id}', 'DELETE'] as const
}

export function getDeleteV1PaymentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.payments>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.payments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PaymentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.payments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.payments>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v1.payments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PaymentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProductTypesQueryKey() {
  return ['v1', '/v1/productTypes'] as const
}

export function getV1ProductTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.productTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.productTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.productTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.productTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProductTypesQueryKey>
  >({
    queryKey: getV1ProductTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.productTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ProductTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.productTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.productTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.productTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.productTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ProductTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ProductTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.productTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.productTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.productTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.productTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ProductTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ProductsQueryKey() {
  return ['v1', '/v1/products'] as const
}

export function getV1ProductsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.products.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.products.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProductsQueryKey>
  >({
    queryKey: getV1ProductsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Products<
  TData = Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Products<
  TData = Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ProductsMutationKey() {
  return ['v1', '/v1/products', 'POST'] as const
}

export function getPostV1ProductsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.products.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.products.post>[0]
      options?: Parameters<typeof client.v1.products.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Products<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.products.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.products.post>[0]
          options?: Parameters<typeof client.v1.products.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ProductsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1ProductsBatchMutationKey() {
  return ['v1', '/v1/products/batch', 'PUT'] as const
}

export function getPutV1ProductsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.products.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.products.batch.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.products.batch.put>[0]
      options?: Parameters<typeof client.v1.products.batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ProductsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.products.batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ProductsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.products.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.products.batch.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.products.batch.put>[0]
          options?: Parameters<typeof client.v1.products.batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ProductsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProductsIdQueryKey(params: Parameters<typeof client.v1.products>[0]) {
  return ['v1', '/v1/products/{id}', params] as const
}

export function getV1ProductsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: Parameters<ReturnType<typeof client.v1.products>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProductsIdQueryKey>
  >({
    queryKey: getV1ProductsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .products(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ProductsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ProductsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1ProductsIdMutationKey() {
  return ['v1', '/v1/products/{id}', 'PUT'] as const
}

export function getPutV1ProductsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.products>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.products>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ProductsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.products(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.products>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.products>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ProductsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1ProductsIdMutationKey() {
  return ['v1', '/v1/products/{id}', 'DELETE'] as const
}

export function getDeleteV1ProductsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.products>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.products>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProductsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.products(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.products>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v1.products>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ProductsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PurchasesQueryKey() {
  return ['v1', '/v1/purchases'] as const
}

export function getV1PurchasesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.purchases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.purchases.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.purchases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.purchases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PurchasesQueryKey>
  >({
    queryKey: getV1PurchasesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.purchases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Purchases<
  TData = Extract<Awaited<ReturnType<typeof client.v1.purchases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.purchases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.purchases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PurchasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.purchases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PurchasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Purchases<
  TData = Extract<Awaited<ReturnType<typeof client.v1.purchases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.purchases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.purchases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PurchasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.purchases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PurchasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PurchasesMutationKey() {
  return ['v1', '/v1/purchases', 'POST'] as const
}

export function getPostV1PurchasesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.purchases.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.purchases.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.purchases.post>[0]
      options?: Parameters<typeof client.v1.purchases.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PurchasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.purchases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Purchases<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.purchases.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.purchases.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.purchases.post>[0]
          options?: Parameters<typeof client.v1.purchases.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PurchasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1PurchasesBatchMutationKey() {
  return ['v1', '/v1/purchases/batch', 'PUT'] as const
}

export function getPutV1PurchasesBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.purchases.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.purchases.batch.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.purchases.batch.put>[0]
      options?: Parameters<typeof client.v1.purchases.batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PurchasesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.purchases.batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PurchasesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.purchases.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.purchases.batch.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.purchases.batch.put>[0]
          options?: Parameters<typeof client.v1.purchases.batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PurchasesBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PurchasesIdQueryKey(params: Parameters<typeof client.v1.purchases>[0]) {
  return ['v1', '/v1/purchases/{id}', params] as const
}

export function getV1PurchasesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.purchases>[0],
  options?: Parameters<ReturnType<typeof client.v1.purchases>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PurchasesIdQueryKey>
  >({
    queryKey: getV1PurchasesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .purchases(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PurchasesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.purchases>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PurchasesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.purchases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PurchasesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PurchasesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.purchases>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PurchasesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.purchases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PurchasesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1PurchasesIdMutationKey() {
  return ['v1', '/v1/purchases/{id}', 'PUT'] as const
}

export function getPutV1PurchasesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.purchases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.purchases>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.purchases>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PurchasesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.purchases(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PurchasesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.purchases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.purchases>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.purchases>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PurchasesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1PurchasesIdMutationKey() {
  return ['v1', '/v1/purchases/{id}', 'DELETE'] as const
}

export function getDeleteV1PurchasesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.purchases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.purchases>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.purchases>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PurchasesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.purchases(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PurchasesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.purchases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.purchases>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v1.purchases>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PurchasesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1QuotesQueryKey() {
  return ['v1', '/v1/quotes'] as const
}

export function getV1QuotesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.quotes.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.quotes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.quotes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1QuotesQueryKey>
  >({
    queryKey: getV1QuotesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.quotes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Quotes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.quotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.quotes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1QuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1QuotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Quotes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.quotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.quotes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1QuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1QuotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1QuotesMutationKey() {
  return ['v1', '/v1/quotes', 'POST'] as const
}

export function getPostV1QuotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.quotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.quotes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.quotes.post>[0]
      options?: Parameters<typeof client.v1.quotes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1QuotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.quotes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Quotes<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.quotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.quotes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.quotes.post>[0]
          options?: Parameters<typeof client.v1.quotes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1QuotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1QuotesBatchMutationKey() {
  return ['v1', '/v1/quotes/batch', 'PUT'] as const
}

export function getPutV1QuotesBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.quotes.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.quotes.batch.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.quotes.batch.put>[0]
      options?: Parameters<typeof client.v1.quotes.batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1QuotesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.quotes.batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1QuotesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.quotes.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.quotes.batch.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.quotes.batch.put>[0]
          options?: Parameters<typeof client.v1.quotes.batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1QuotesBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1QuotesCloseIdMutationKey() {
  return ['v1', '/v1/quotes/close/{id}', 'PUT'] as const
}

export function getPutV1QuotesCloseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.quotes.close>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.quotes.close>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.quotes.close>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.quotes.close>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.quotes.close>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1QuotesCloseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.quotes.close(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1QuotesCloseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.quotes.close>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.quotes.close>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.quotes.close>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.quotes.close>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.quotes.close>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1QuotesCloseIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1QuotesCreateQuoteWithGeneratingReferenceMutationKey() {
  return ['v1', '/v1/quotes/createQuoteWithGeneratingReference', 'POST'] as const
}

export function getPostV1QuotesCreateQuoteWithGeneratingReferenceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.quotes.createQuoteWithGeneratingReference.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.quotes.createQuoteWithGeneratingReference.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.quotes.createQuoteWithGeneratingReference.post>[0]
      options?: Parameters<typeof client.v1.quotes.createQuoteWithGeneratingReference.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1QuotesCreateQuoteWithGeneratingReferenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.quotes.createQuoteWithGeneratingReference.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1QuotesCreateQuoteWithGeneratingReference<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.quotes.createQuoteWithGeneratingReference.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.quotes.createQuoteWithGeneratingReference.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.quotes.createQuoteWithGeneratingReference.post>[0]
          options?: Parameters<typeof client.v1.quotes.createQuoteWithGeneratingReference.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1QuotesCreateQuoteWithGeneratingReferenceMutationOptions<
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

export function getPostV1QuotesGenerateSaleInvoiceMutationKey() {
  return ['v1', '/v1/quotes/generateSaleInvoice', 'POST'] as const
}

export function getPostV1QuotesGenerateSaleInvoiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.quotes.generateSaleInvoice.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.quotes.generateSaleInvoice.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.quotes.generateSaleInvoice.post>[0]
      options?: Parameters<typeof client.v1.quotes.generateSaleInvoice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1QuotesGenerateSaleInvoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.quotes.generateSaleInvoice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1QuotesGenerateSaleInvoice<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.quotes.generateSaleInvoice.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.quotes.generateSaleInvoice.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.quotes.generateSaleInvoice.post>[0]
          options?: Parameters<typeof client.v1.quotes.generateSaleInvoice.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1QuotesGenerateSaleInvoiceMutationOptions<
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

export function getPutV1QuotesReopenIdMutationKey() {
  return ['v1', '/v1/quotes/reopen/{id}', 'PUT'] as const
}

export function getPutV1QuotesReopenIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.quotes.reopen>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.quotes.reopen>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.quotes.reopen>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.quotes.reopen>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.quotes.reopen>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1QuotesReopenIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.quotes.reopen(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1QuotesReopenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.quotes.reopen>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.quotes.reopen>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.quotes.reopen>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.quotes.reopen>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.quotes.reopen>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1QuotesReopenIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1QuotesIdQueryKey(params: Parameters<typeof client.v1.quotes>[0]) {
  return ['v1', '/v1/quotes/{id}', params] as const
}

export function getV1QuotesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.quotes>[0],
  options?: Parameters<ReturnType<typeof client.v1.quotes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1QuotesIdQueryKey>
  >({
    queryKey: getV1QuotesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .quotes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1QuotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1QuotesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1QuotesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1QuotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1QuotesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1QuotesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1QuotesIdMutationKey() {
  return ['v1', '/v1/quotes/{id}', 'PUT'] as const
}

export function getPutV1QuotesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.quotes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.quotes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1QuotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.quotes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1QuotesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.quotes>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.quotes>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1QuotesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1QuotesIdMutationKey() {
  return ['v1', '/v1/quotes/{id}', 'DELETE'] as const
}

export function getDeleteV1QuotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.quotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.quotes>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.quotes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1QuotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.quotes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1QuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.quotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.quotes>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v1.quotes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1QuotesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SalesQueryKey() {
  return ['v1', '/v1/sales'] as const
}

export function getV1SalesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.sales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sales.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.sales.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.sales.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1SalesQueryKey>
  >({
    queryKey: getV1SalesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.sales.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Sales<
  TData = Extract<Awaited<ReturnType<typeof client.v1.sales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sales.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.sales.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.sales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1SalesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Sales<
  TData = Extract<Awaited<ReturnType<typeof client.v1.sales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sales.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.sales.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.sales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1SalesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1SalesCreditNotesQueryKey() {
  return ['v1', '/v1/salesCreditNotes'] as const
}

export function getV1SalesCreditNotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.salesCreditNotes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesCreditNotes.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.salesCreditNotes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.salesCreditNotes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1SalesCreditNotesQueryKey>
  >({
    queryKey: getV1SalesCreditNotesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.salesCreditNotes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1SalesCreditNotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.salesCreditNotes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesCreditNotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.salesCreditNotes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesCreditNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.salesCreditNotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1SalesCreditNotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1SalesCreditNotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.salesCreditNotes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesCreditNotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.salesCreditNotes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesCreditNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.salesCreditNotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1SalesCreditNotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1SalesCreditNotesMutationKey() {
  return ['v1', '/v1/salesCreditNotes', 'POST'] as const
}

export function getPostV1SalesCreditNotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesCreditNotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.salesCreditNotes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.salesCreditNotes.post>[0]
      options?: Parameters<typeof client.v1.salesCreditNotes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SalesCreditNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.salesCreditNotes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SalesCreditNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesCreditNotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.salesCreditNotes.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.salesCreditNotes.post>[0]
          options?: Parameters<typeof client.v1.salesCreditNotes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SalesCreditNotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1SalesCreditNotesBatchMutationKey() {
  return ['v1', '/v1/salesCreditNotes/batch', 'PUT'] as const
}

export function getPutV1SalesCreditNotesBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesCreditNotes.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.salesCreditNotes.batch.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.salesCreditNotes.batch.put>[0]
      options?: Parameters<typeof client.v1.salesCreditNotes.batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SalesCreditNotesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.salesCreditNotes.batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SalesCreditNotesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesCreditNotes.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.salesCreditNotes.batch.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.salesCreditNotes.batch.put>[0]
          options?: Parameters<typeof client.v1.salesCreditNotes.batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1SalesCreditNotesBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SalesCreditNotesIdQueryKey(
  params: Parameters<typeof client.v1.salesCreditNotes>[0],
) {
  return ['v1', '/v1/salesCreditNotes/{id}', params] as const
}

export function getV1SalesCreditNotesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.salesCreditNotes>[0],
  options?: Parameters<ReturnType<typeof client.v1.salesCreditNotes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SalesCreditNotesIdQueryKey>
  >({
    queryKey: getV1SalesCreditNotesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .salesCreditNotes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1SalesCreditNotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.salesCreditNotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesCreditNotesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.salesCreditNotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1SalesCreditNotesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1SalesCreditNotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.salesCreditNotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesCreditNotesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.salesCreditNotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1SalesCreditNotesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1SalesCreditNotesIdMutationKey() {
  return ['v1', '/v1/salesCreditNotes/{id}', 'PUT'] as const
}

export function getPutV1SalesCreditNotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.salesCreditNotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.salesCreditNotes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.salesCreditNotes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SalesCreditNotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.salesCreditNotes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SalesCreditNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.salesCreditNotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.salesCreditNotes>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.salesCreditNotes>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1SalesCreditNotesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1SalesCreditNotesIdMutationKey() {
  return ['v1', '/v1/salesCreditNotes/{id}', 'DELETE'] as const
}

export function getDeleteV1SalesCreditNotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.salesCreditNotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.salesCreditNotes>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.salesCreditNotes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SalesCreditNotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.salesCreditNotes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SalesCreditNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.salesCreditNotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.salesCreditNotes>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v1.salesCreditNotes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1SalesCreditNotesIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1SalesEntriesQueryKey() {
  return ['v1', '/v1/salesEntries'] as const
}

export function getV1SalesEntriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.salesEntries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesEntries.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.salesEntries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.salesEntries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1SalesEntriesQueryKey>
  >({
    queryKey: getV1SalesEntriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.salesEntries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1SalesEntries<
  TData = Extract<Awaited<ReturnType<typeof client.v1.salesEntries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesEntries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.salesEntries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.salesEntries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1SalesEntriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1SalesEntries<
  TData = Extract<Awaited<ReturnType<typeof client.v1.salesEntries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesEntries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.salesEntries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.salesEntries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1SalesEntriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1SalesEntriesMutationKey() {
  return ['v1', '/v1/salesEntries', 'POST'] as const
}

export function getPostV1SalesEntriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesEntries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.salesEntries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.salesEntries.post>[0]
      options?: Parameters<typeof client.v1.salesEntries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SalesEntriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.salesEntries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SalesEntries<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesEntries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.salesEntries.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.salesEntries.post>[0]
          options?: Parameters<typeof client.v1.salesEntries.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SalesEntriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1SalesEntriesBatchMutationKey() {
  return ['v1', '/v1/salesEntries/batch', 'PUT'] as const
}

export function getPutV1SalesEntriesBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesEntries.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.salesEntries.batch.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.salesEntries.batch.put>[0]
      options?: Parameters<typeof client.v1.salesEntries.batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SalesEntriesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.salesEntries.batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SalesEntriesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesEntries.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.salesEntries.batch.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.salesEntries.batch.put>[0]
          options?: Parameters<typeof client.v1.salesEntries.batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1SalesEntriesBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SalesEntriesIdQueryKey(params: Parameters<typeof client.v1.salesEntries>[0]) {
  return ['v1', '/v1/salesEntries/{id}', params] as const
}

export function getV1SalesEntriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.salesEntries>[0],
  options?: Parameters<ReturnType<typeof client.v1.salesEntries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SalesEntriesIdQueryKey>
  >({
    queryKey: getV1SalesEntriesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .salesEntries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1SalesEntriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.salesEntries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesEntriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.salesEntries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1SalesEntriesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1SalesEntriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.salesEntries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesEntriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.salesEntries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1SalesEntriesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1SalesEntriesIdMutationKey() {
  return ['v1', '/v1/salesEntries/{id}', 'PUT'] as const
}

export function getPutV1SalesEntriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.salesEntries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.salesEntries>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.salesEntries>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SalesEntriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.salesEntries(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SalesEntriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.salesEntries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.salesEntries>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.salesEntries>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1SalesEntriesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1SalesEntriesIdMutationKey() {
  return ['v1', '/v1/salesEntries/{id}', 'DELETE'] as const
}

export function getDeleteV1SalesEntriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.salesEntries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.salesEntries>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.salesEntries>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SalesEntriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.salesEntries(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SalesEntriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.salesEntries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.salesEntries>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v1.salesEntries>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1SalesEntriesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SalesInvoicesQueryKey() {
  return ['v1', '/v1/salesInvoices'] as const
}

export function getV1SalesInvoicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.salesInvoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesInvoices.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.salesInvoices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.salesInvoices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1SalesInvoicesQueryKey>
  >({
    queryKey: getV1SalesInvoicesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.salesInvoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1SalesInvoices<
  TData = Extract<Awaited<ReturnType<typeof client.v1.salesInvoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesInvoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.salesInvoices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.salesInvoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1SalesInvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1SalesInvoices<
  TData = Extract<Awaited<ReturnType<typeof client.v1.salesInvoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesInvoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.salesInvoices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.salesInvoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1SalesInvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1SalesInvoicesMutationKey() {
  return ['v1', '/v1/salesInvoices', 'POST'] as const
}

export function getPostV1SalesInvoicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesInvoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.salesInvoices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.salesInvoices.post>[0]
      options?: Parameters<typeof client.v1.salesInvoices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SalesInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.salesInvoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SalesInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesInvoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.salesInvoices.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.salesInvoices.post>[0]
          options?: Parameters<typeof client.v1.salesInvoices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SalesInvoicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1SalesInvoicesBatchMutationKey() {
  return ['v1', '/v1/salesInvoices/batch', 'PUT'] as const
}

export function getPutV1SalesInvoicesBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesInvoices.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.salesInvoices.batch.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.salesInvoices.batch.put>[0]
      options?: Parameters<typeof client.v1.salesInvoices.batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SalesInvoicesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.salesInvoices.batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SalesInvoicesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesInvoices.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.salesInvoices.batch.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.salesInvoices.batch.put>[0]
          options?: Parameters<typeof client.v1.salesInvoices.batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1SalesInvoicesBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SalesInvoicesCreateSaleInvoiceWithGeneratingReferenceMutationKey() {
  return ['v1', '/v1/salesInvoices/createSaleInvoiceWithGeneratingReference', 'POST'] as const
}

export function getPostV1SalesInvoicesCreateSaleInvoiceWithGeneratingReferenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.salesInvoices.createSaleInvoiceWithGeneratingReference.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.v1.salesInvoices.createSaleInvoiceWithGeneratingReference.post>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        typeof client.v1.salesInvoices.createSaleInvoiceWithGeneratingReference.post
      >[0]
      options?: Parameters<
        typeof client.v1.salesInvoices.createSaleInvoiceWithGeneratingReference.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SalesInvoicesCreateSaleInvoiceWithGeneratingReferenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.v1.salesInvoices.createSaleInvoiceWithGeneratingReference.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SalesInvoicesCreateSaleInvoiceWithGeneratingReference<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.salesInvoices.createSaleInvoiceWithGeneratingReference.post>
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
            ReturnType<typeof client.v1.salesInvoices.createSaleInvoiceWithGeneratingReference.post>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            typeof client.v1.salesInvoices.createSaleInvoiceWithGeneratingReference.post
          >[0]
          options?: Parameters<
            typeof client.v1.salesInvoices.createSaleInvoiceWithGeneratingReference.post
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
    getPostV1SalesInvoicesCreateSaleInvoiceWithGeneratingReferenceMutationOptions<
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

export function getV1SalesInvoicesIdQueryKey(
  params: Parameters<typeof client.v1.salesInvoices>[0],
) {
  return ['v1', '/v1/salesInvoices/{id}', params] as const
}

export function getV1SalesInvoicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.salesInvoices>[0],
  options?: Parameters<ReturnType<typeof client.v1.salesInvoices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SalesInvoicesIdQueryKey>
  >({
    queryKey: getV1SalesInvoicesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .salesInvoices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1SalesInvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.salesInvoices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesInvoicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.salesInvoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1SalesInvoicesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1SalesInvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.salesInvoices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesInvoicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.salesInvoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1SalesInvoicesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1SalesInvoicesIdMutationKey() {
  return ['v1', '/v1/salesInvoices/{id}', 'PUT'] as const
}

export function getPutV1SalesInvoicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.salesInvoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.salesInvoices>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.salesInvoices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SalesInvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.salesInvoices(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SalesInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.salesInvoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.salesInvoices>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.salesInvoices>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1SalesInvoicesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1SalesInvoicesIdMutationKey() {
  return ['v1', '/v1/salesInvoices/{id}', 'DELETE'] as const
}

export function getDeleteV1SalesInvoicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.salesInvoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.salesInvoices>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.salesInvoices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SalesInvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.salesInvoices(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SalesInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.salesInvoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.salesInvoices>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v1.salesInvoices>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1SalesInvoicesIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1SalesRepsQueryKey() {
  return ['v1', '/v1/salesReps'] as const
}

export function getV1SalesRepsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.salesReps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesReps.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.salesReps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.salesReps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1SalesRepsQueryKey>
  >({
    queryKey: getV1SalesRepsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.salesReps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1SalesReps<
  TData = Extract<Awaited<ReturnType<typeof client.v1.salesReps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesReps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.salesReps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesRepsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.salesReps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1SalesRepsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1SalesReps<
  TData = Extract<Awaited<ReturnType<typeof client.v1.salesReps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesReps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.salesReps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesRepsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.salesReps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1SalesRepsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1SalesRepsMutationKey() {
  return ['v1', '/v1/salesReps', 'POST'] as const
}

export function getPostV1SalesRepsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesReps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.salesReps.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.salesReps.post>[0]
      options?: Parameters<typeof client.v1.salesReps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SalesRepsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.salesReps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SalesReps<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesReps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.salesReps.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.salesReps.post>[0]
          options?: Parameters<typeof client.v1.salesReps.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SalesRepsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1SalesRepsBatchMutationKey() {
  return ['v1', '/v1/salesReps/batch', 'PUT'] as const
}

export function getPutV1SalesRepsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesReps.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.salesReps.batch.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.salesReps.batch.put>[0]
      options?: Parameters<typeof client.v1.salesReps.batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SalesRepsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.salesReps.batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SalesRepsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesReps.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.salesReps.batch.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.salesReps.batch.put>[0]
          options?: Parameters<typeof client.v1.salesReps.batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1SalesRepsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SalesRepsIdQueryKey(params: Parameters<typeof client.v1.salesReps>[0]) {
  return ['v1', '/v1/salesReps/{id}', params] as const
}

export function getV1SalesRepsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.salesReps>[0],
  options?: Parameters<ReturnType<typeof client.v1.salesReps>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SalesRepsIdQueryKey>
  >({
    queryKey: getV1SalesRepsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .salesReps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1SalesRepsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.salesReps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesRepsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.salesReps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1SalesRepsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1SalesRepsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.salesReps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesRepsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.salesReps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1SalesRepsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1SalesRepsIdMutationKey() {
  return ['v1', '/v1/salesReps/{id}', 'PUT'] as const
}

export function getPutV1SalesRepsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.salesReps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.salesReps>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.salesReps>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SalesRepsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.salesReps(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SalesRepsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.salesReps>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.salesReps>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.salesReps>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1SalesRepsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1SalesRepsIdMutationKey() {
  return ['v1', '/v1/salesReps/{id}', 'DELETE'] as const
}

export function getDeleteV1SalesRepsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.salesReps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.salesReps>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.salesReps>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SalesRepsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.salesReps(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SalesRepsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.salesReps>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.salesReps>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v1.salesReps>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1SalesRepsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SuppliersQueryKey() {
  return ['v1', '/v1/suppliers'] as const
}

export function getV1SuppliersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.suppliers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.suppliers.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.suppliers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.suppliers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1SuppliersQueryKey>
  >({
    queryKey: getV1SuppliersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.suppliers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Suppliers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.suppliers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.suppliers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.suppliers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SuppliersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.suppliers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1SuppliersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Suppliers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.suppliers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.suppliers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.suppliers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SuppliersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.suppliers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1SuppliersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1SuppliersMutationKey() {
  return ['v1', '/v1/suppliers', 'POST'] as const
}

export function getPostV1SuppliersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.suppliers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.suppliers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.suppliers.post>[0]
      options?: Parameters<typeof client.v1.suppliers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SuppliersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.suppliers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Suppliers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.suppliers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.suppliers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.suppliers.post>[0]
          options?: Parameters<typeof client.v1.suppliers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SuppliersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1SuppliersBatchMutationKey() {
  return ['v1', '/v1/suppliers/batch', 'PUT'] as const
}

export function getPutV1SuppliersBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.suppliers.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.suppliers.batch.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.suppliers.batch.put>[0]
      options?: Parameters<typeof client.v1.suppliers.batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SuppliersBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.suppliers.batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SuppliersBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.suppliers.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.suppliers.batch.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.suppliers.batch.put>[0]
          options?: Parameters<typeof client.v1.suppliers.batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1SuppliersBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SuppliersIdQueryKey(
  params: Parameters<typeof client.v1.suppliers>[0],
  options?: Parameters<ReturnType<typeof client.v1.suppliers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/suppliers/{id}', params, keyArgs] as const
}

export function getV1SuppliersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.suppliers>[0],
  options?: Parameters<ReturnType<typeof client.v1.suppliers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SuppliersIdQueryKey>
  >({
    queryKey: getV1SuppliersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .suppliers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1SuppliersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.suppliers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SuppliersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.suppliers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1SuppliersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1SuppliersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.suppliers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SuppliersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.suppliers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1SuppliersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1SuppliersIdMutationKey() {
  return ['v1', '/v1/suppliers/{id}', 'PUT'] as const
}

export function getPutV1SuppliersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.suppliers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.suppliers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.suppliers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SuppliersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.suppliers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SuppliersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.suppliers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.suppliers>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.suppliers>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1SuppliersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1SuppliersIdMutationKey() {
  return ['v1', '/v1/suppliers/{id}', 'DELETE'] as const
}

export function getDeleteV1SuppliersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.suppliers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.suppliers>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.suppliers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SuppliersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.suppliers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SuppliersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.suppliers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.suppliers>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v1.suppliers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1SuppliersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SuppliersItemIdAccountTransQueryKey(
  params: Parameters<typeof client.v1.suppliers>[0],
) {
  return ['v1', '/v1/suppliers/{itemId}/accountTrans', params] as const
}

export function getV1SuppliersItemIdAccountTransQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['accountTrans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['accountTrans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.suppliers>[0],
  options?: Parameters<ReturnType<typeof client.v1.suppliers>['accountTrans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['accountTrans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SuppliersItemIdAccountTransQueryKey>
  >({
    queryKey: getV1SuppliersItemIdAccountTransQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .suppliers(params)
        .accountTrans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1SuppliersItemIdAccountTrans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['accountTrans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['accountTrans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.suppliers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['accountTrans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SuppliersItemIdAccountTransQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.suppliers>['accountTrans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1SuppliersItemIdAccountTransQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1SuppliersItemIdAccountTrans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['accountTrans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['accountTrans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.suppliers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['accountTrans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SuppliersItemIdAccountTransQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.suppliers>['accountTrans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1SuppliersItemIdAccountTransQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1SuppliersItemIdOpeningBalanceQueryKey(
  params: Parameters<typeof client.v1.suppliers>[0],
) {
  return ['v1', '/v1/suppliers/{itemId}/openingBalance', params] as const
}

export function getV1SuppliersItemIdOpeningBalanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.suppliers>[0],
  options?: Parameters<ReturnType<typeof client.v1.suppliers>['openingBalance']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SuppliersItemIdOpeningBalanceQueryKey>
  >({
    queryKey: getV1SuppliersItemIdOpeningBalanceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .suppliers(params)
        .openingBalance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1SuppliersItemIdOpeningBalance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.suppliers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SuppliersItemIdOpeningBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.suppliers>['openingBalance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1SuppliersItemIdOpeningBalanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1SuppliersItemIdOpeningBalance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.suppliers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SuppliersItemIdOpeningBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.suppliers>['openingBalance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1SuppliersItemIdOpeningBalanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1SuppliersItemIdOpeningBalanceListQueryKey(
  params: Parameters<typeof client.v1.suppliers>[0],
) {
  return ['v1', '/v1/suppliers/{itemId}/openingBalanceList', params] as const
}

export function getV1SuppliersItemIdOpeningBalanceListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalanceList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalanceList']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.suppliers>[0],
  options?: Parameters<ReturnType<typeof client.v1.suppliers>['openingBalanceList']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalanceList']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SuppliersItemIdOpeningBalanceListQueryKey>
  >({
    queryKey: getV1SuppliersItemIdOpeningBalanceListQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .suppliers(params)
        .openingBalanceList.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1SuppliersItemIdOpeningBalanceList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalanceList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalanceList']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.suppliers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalanceList']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SuppliersItemIdOpeningBalanceListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.suppliers>['openingBalanceList']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1SuppliersItemIdOpeningBalanceListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1SuppliersItemIdOpeningBalanceList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalanceList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalanceList']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.suppliers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalanceList']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SuppliersItemIdOpeningBalanceListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.suppliers>['openingBalanceList']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1SuppliersItemIdOpeningBalanceListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1UserDefinedFieldsQueryKey() {
  return ['v1', '/v1/userDefinedFields'] as const
}

export function getV1UserDefinedFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.userDefinedFields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.userDefinedFields.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.userDefinedFields.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.userDefinedFields.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1UserDefinedFieldsQueryKey>
  >({
    queryKey: getV1UserDefinedFieldsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.userDefinedFields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1UserDefinedFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.userDefinedFields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.userDefinedFields.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.userDefinedFields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserDefinedFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.userDefinedFields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UserDefinedFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UserDefinedFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.userDefinedFields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.userDefinedFields.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.userDefinedFields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserDefinedFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.userDefinedFields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UserDefinedFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1VatAnalysisTypesQueryKey() {
  return ['v1', '/v1/vatAnalysisTypes'] as const
}

export function getV1VatAnalysisTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.vatAnalysisTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vatAnalysisTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.vatAnalysisTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.vatAnalysisTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1VatAnalysisTypesQueryKey>
  >({
    queryKey: getV1VatAnalysisTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.vatAnalysisTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1VatAnalysisTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.vatAnalysisTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vatAnalysisTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.vatAnalysisTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1VatAnalysisTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.vatAnalysisTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1VatAnalysisTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1VatAnalysisTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.vatAnalysisTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vatAnalysisTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.vatAnalysisTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1VatAnalysisTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.vatAnalysisTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1VatAnalysisTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1VatCategoriesQueryKey() {
  return ['v1', '/v1/vatCategories'] as const
}

export function getV1VatCategoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.vatCategories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vatCategories.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.vatCategories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.vatCategories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1VatCategoriesQueryKey>
  >({
    queryKey: getV1VatCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.vatCategories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1VatCategories<
  TData = Extract<Awaited<ReturnType<typeof client.v1.vatCategories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vatCategories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.vatCategories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1VatCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.vatCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1VatCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1VatCategories<
  TData = Extract<Awaited<ReturnType<typeof client.v1.vatCategories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vatCategories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.vatCategories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1VatCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.vatCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1VatCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1VatCategoriesVatRatesMutationKey() {
  return ['v1', '/v1/vatCategories/vatRates', 'POST'] as const
}

export function getPostV1VatCategoriesVatRatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.vatCategories.vatRates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.vatCategories.vatRates.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.vatCategories.vatRates.post>[0]
      options?: Parameters<typeof client.v1.vatCategories.vatRates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1VatCategoriesVatRatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.vatCategories.vatRates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1VatCategoriesVatRates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.vatCategories.vatRates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.vatCategories.vatRates.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.vatCategories.vatRates.post>[0]
          options?: Parameters<typeof client.v1.vatCategories.vatRates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1VatCategoriesVatRatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1VatRatesQueryKey() {
  return ['v1', '/v1/vatRates'] as const
}

export function getV1VatRatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.vatRates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vatRates.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.vatRates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.vatRates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1VatRatesQueryKey>
  >({
    queryKey: getV1VatRatesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.vatRates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1VatRates<
  TData = Extract<Awaited<ReturnType<typeof client.v1.vatRates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vatRates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.vatRates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1VatRatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.vatRates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1VatRatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1VatRates<
  TData = Extract<Awaited<ReturnType<typeof client.v1.vatRates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vatRates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.vatRates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1VatRatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.vatRates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1VatRatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1VatTypesQueryKey() {
  return ['v1', '/v1/vatTypes'] as const
}

export function getV1VatTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.vatTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vatTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.vatTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.vatTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1VatTypesQueryKey>
  >({
    queryKey: getV1VatTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.vatTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1VatTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.vatTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vatTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.vatTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1VatTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.vatTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1VatTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1VatTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.vatTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vatTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.vatTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1VatTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.vatTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1VatTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
