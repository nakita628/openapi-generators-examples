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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1AccountsQueryKey() {
  return ['v1', '/v1/accounts'] as const
}

export function getV1AccountsQueryOptions(options?: Parameters<typeof client.v1.accounts.get>[0]) {
  return {
    queryKey: getV1AccountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Accounts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
          ReturnType<typeof getV1AccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AccountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.accounts.get({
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

export function getV1AnalysisCategoriesQueryKey() {
  return ['v1', '/v1/analysisCategories'] as const
}

export function getV1AnalysisCategoriesQueryOptions(
  options?: Parameters<typeof client.v1.analysisCategories.get>[0],
) {
  return {
    queryKey: getV1AnalysisCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.analysisCategories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.analysisCategories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.analysisCategories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AnalysisCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.analysisCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AnalysisCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.analysisCategories.get({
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

export function getV1BankAccountsQueryKey() {
  return ['v1', '/v1/bankAccounts'] as const
}

export function getV1BankAccountsQueryOptions(
  options?: Parameters<typeof client.v1.bankAccounts.get>[0],
) {
  return {
    queryKey: getV1BankAccountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.bankAccounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1BankAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.bankAccounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bankAccounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.bankAccounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.bankAccounts.get>>, { error: null }>['data'],
          ReturnType<typeof getV1BankAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.bankAccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BankAccountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.bankAccounts.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.bankAccounts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.bankAccounts.post>[0]
            options?: Parameters<typeof client.v1.bankAccounts.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1BankAccountsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bankAccounts>[0]>,
) {
  return ['v1', '/v1/bankAccounts/{id}', toValue(params)] as const
}

export function getV1BankAccountsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bankAccounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.bankAccounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BankAccountsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .bankAccounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bankAccounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.bankAccounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BankAccountsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bankAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BankAccountsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .bankAccounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.bankAccounts>[0]>) {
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
      const { data, error } = await client.v1.bankAccounts(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bankAccounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.bankAccounts>[0]>) {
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
      const { data, error } = await client.v1.bankAccounts(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bankAccounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1BookTranTypesQueryOptions(
  options?: Parameters<typeof client.v1.bookTranTypes.get>[0],
) {
  return {
    queryKey: getV1BookTranTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.bookTranTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1BookTranTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.bookTranTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bookTranTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.bookTranTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.bookTranTypes.get>>, { error: null }>['data'],
          ReturnType<typeof getV1BookTranTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.bookTranTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BookTranTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.bookTranTypes.get({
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

export function getV1CashPaymentsQueryKey() {
  return ['v1', '/v1/cashPayments'] as const
}

export function getV1CashPaymentsQueryOptions(
  options?: Parameters<typeof client.v1.cashPayments.get>[0],
) {
  return {
    queryKey: getV1CashPaymentsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.cashPayments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1CashPayments<
  TData = Extract<Awaited<ReturnType<typeof client.v1.cashPayments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cashPayments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.cashPayments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.cashPayments.get>>, { error: null }>['data'],
          ReturnType<typeof getV1CashPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.cashPayments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CashPaymentsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.cashPayments.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.cashPayments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.cashPayments.post>[0]
            options?: Parameters<typeof client.v1.cashPayments.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1CashPaymentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cashPayments>[0]>,
) {
  return ['v1', '/v1/cashPayments/{id}', toValue(params)] as const
}

export function getV1CashPaymentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cashPayments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.cashPayments>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CashPaymentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .cashPayments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cashPayments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cashPayments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CashPaymentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.cashPayments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CashPaymentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .cashPayments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.cashPayments>[0]>) {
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
      const { data, error } = await client.v1.cashPayments(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cashPayments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.cashPayments>[0]>) {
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
      const { data, error } = await client.v1.cashPayments(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cashPayments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1CashReceiptsQueryOptions(
  options?: Parameters<typeof client.v1.cashReceipts.get>[0],
) {
  return {
    queryKey: getV1CashReceiptsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.cashReceipts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1CashReceipts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.cashReceipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cashReceipts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.cashReceipts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.cashReceipts.get>>, { error: null }>['data'],
          ReturnType<typeof getV1CashReceiptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.cashReceipts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CashReceiptsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.cashReceipts.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.cashReceipts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.cashReceipts.post>[0]
            options?: Parameters<typeof client.v1.cashReceipts.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1CashReceiptsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cashReceipts>[0]>,
) {
  return ['v1', '/v1/cashReceipts/{id}', toValue(params)] as const
}

export function getV1CashReceiptsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cashReceipts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.cashReceipts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CashReceiptsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .cashReceipts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cashReceipts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cashReceipts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CashReceiptsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.cashReceipts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CashReceiptsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .cashReceipts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.cashReceipts>[0]>) {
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
      const { data, error } = await client.v1.cashReceipts(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cashReceipts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.cashReceipts>[0]>) {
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
      const { data, error } = await client.v1.cashReceipts(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cashReceipts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1CategoryTypesQueryOptions(
  options?: Parameters<typeof client.v1.categoryTypes.get>[0],
) {
  return {
    queryKey: getV1CategoryTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.categoryTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1CategoryTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.categoryTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.categoryTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.categoryTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.categoryTypes.get>>, { error: null }>['data'],
          ReturnType<typeof getV1CategoryTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.categoryTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CategoryTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.categoryTypes.get({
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

export function getV1CompanySettingsQueryKey() {
  return ['v1', '/v1/companySettings'] as const
}

export function getV1CompanySettingsQueryOptions(
  options?: Parameters<typeof client.v1.companySettings.get>[0],
) {
  return {
    queryKey: getV1CompanySettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.companySettings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.companySettings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.companySettings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CompanySettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.companySettings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CompanySettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.companySettings.get({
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

export function getV1CompanySetupConfigQueryKey() {
  return ['v1', '/v1/companySetupConfig'] as const
}

export function getV1CompanySetupConfigQueryOptions(
  options?: Parameters<typeof client.v1.companySetupConfig.get>[0],
) {
  return {
    queryKey: getV1CompanySetupConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.companySetupConfig.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.companySetupConfig.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.companySetupConfig.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CompanySetupConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.companySetupConfig.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CompanySetupConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.companySetupConfig.get({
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

export function getV1CompanySetupConfigGetCompanyOptionsQueryKey() {
  return ['v1', '/v1/companySetupConfig/getCompanyOptions'] as const
}

export function getV1CompanySetupConfigGetCompanyOptionsQueryOptions(
  options?: Parameters<typeof client.v1.companySetupConfig.getCompanyOptions.get>[0],
) {
  return {
    queryKey: getV1CompanySetupConfigGetCompanyOptionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.companySetupConfig.getCompanyOptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.companySetupConfig.getCompanyOptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.companySetupConfig.getCompanyOptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CompanySetupConfigGetCompanyOptionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getV1CompanySetupConfigGetCompanyOptionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.companySetupConfig.getCompanyOptions.get({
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

export function getV1CompanySetupConfigGetFinancialYearQueryKey() {
  return ['v1', '/v1/companySetupConfig/getFinancialYear'] as const
}

export function getV1CompanySetupConfigGetFinancialYearQueryOptions(
  options?: Parameters<typeof client.v1.companySetupConfig.getFinancialYear.get>[0],
) {
  return {
    queryKey: getV1CompanySetupConfigGetFinancialYearQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.companySetupConfig.getFinancialYear.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.companySetupConfig.getFinancialYear.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.companySetupConfig.getFinancialYear.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CompanySetupConfigGetFinancialYearQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getV1CompanySetupConfigGetFinancialYearQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.companySetupConfig.getFinancialYear.get({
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

export function getV1CustomersQueryKey() {
  return ['v1', '/v1/customers'] as const
}

export function getV1CustomersQueryOptions(
  options?: Parameters<typeof client.v1.customers.get>[0],
) {
  return {
    queryKey: getV1CustomersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Customers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.customers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.customers.get>>, { error: null }>['data'],
          ReturnType<typeof getV1CustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CustomersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.customers.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.customers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.customers.post>[0]
            options?: Parameters<typeof client.v1.customers.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.customers.batch.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.customers.batch.put>[0]
            options?: Parameters<typeof client.v1.customers.batch.put>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/customers/{id}', toValue(params), keyArgs] as const
}

export function getV1CustomersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.customers>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CustomersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .customers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.customers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CustomersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CustomersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .customers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>) {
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
      const { data, error } = await client.v1.customers(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>) {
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
      const { data, error } = await client.v1.customers(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>,
) {
  return ['v1', '/v1/customers/{itemId}/accountTrans', toValue(params)] as const
}

export function getV1CustomersItemIdAccountTransQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.customers>['accountTrans']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CustomersItemIdAccountTransQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .customers(toValue(params))
        .accountTrans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.customers>['accountTrans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.customers>['accountTrans']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CustomersItemIdAccountTransQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1CustomersItemIdAccountTransQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .customers(toValue(params))
          .accountTrans.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1CustomersItemIdOpeningBalanceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>,
) {
  return ['v1', '/v1/customers/{itemId}/openingBalance', toValue(params)] as const
}

export function getV1CustomersItemIdOpeningBalanceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.customers>['openingBalance']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CustomersItemIdOpeningBalanceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .customers(toValue(params))
        .openingBalance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.customers>['openingBalance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.customers>['openingBalance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CustomersItemIdOpeningBalanceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1CustomersItemIdOpeningBalanceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .customers(toValue(params))
          .openingBalance.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1CustomersItemIdOpeningBalanceListQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>,
) {
  return ['v1', '/v1/customers/{itemId}/openingBalanceList', toValue(params)] as const
}

export function getV1CustomersItemIdOpeningBalanceListQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.customers>['openingBalanceList']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CustomersItemIdOpeningBalanceListQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .customers(toValue(params))
        .openingBalanceList.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.customers>['openingBalanceList']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.customers>['openingBalanceList']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CustomersItemIdOpeningBalanceListQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1CustomersItemIdOpeningBalanceListQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .customers(toValue(params))
          .openingBalanceList.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1CustomersItemIdQuotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>,
) {
  return ['v1', '/v1/customers/{itemId}/quotes', toValue(params)] as const
}

export function getV1CustomersItemIdQuotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.customers>['quotes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CustomersItemIdQuotesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .customers(toValue(params))
        .quotes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.customers>['quotes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.customers>['quotes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CustomersItemIdQuotesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1CustomersItemIdQuotesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .customers(toValue(params))
          .quotes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1OwnerTypeGroupsQueryOptions(
  options?: Parameters<typeof client.v1.ownerTypeGroups.get>[0],
) {
  return {
    queryKey: getV1OwnerTypeGroupsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.ownerTypeGroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.ownerTypeGroups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.ownerTypeGroups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OwnerTypeGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.ownerTypeGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OwnerTypeGroupsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.ownerTypeGroups.get({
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

export function getV1OwnerTypesQueryKey() {
  return ['v1', '/v1/ownerTypes'] as const
}

export function getV1OwnerTypesQueryOptions(
  options?: Parameters<typeof client.v1.ownerTypes.get>[0],
) {
  return {
    queryKey: getV1OwnerTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.ownerTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1OwnerTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.ownerTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ownerTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.ownerTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.ownerTypes.get>>, { error: null }>['data'],
          ReturnType<typeof getV1OwnerTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.ownerTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OwnerTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.ownerTypes.get({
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

export function getV1PaymentsQueryKey() {
  return ['v1', '/v1/payments'] as const
}

export function getV1PaymentsQueryOptions(options?: Parameters<typeof client.v1.payments.get>[0]) {
  return {
    queryKey: getV1PaymentsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Payments<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
          ReturnType<typeof getV1PaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1PaymentsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.payments.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.payments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.payments.post>[0]
            options?: Parameters<typeof client.v1.payments.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.payments.batch.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.payments.batch.put>[0]
            options?: Parameters<typeof client.v1.payments.batch.put>[1]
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

export function getV1PaymentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.payments>[0]>,
) {
  return ['v1', '/v1/payments/{id}', toValue(params)] as const
}

export function getV1PaymentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.payments>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PaymentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .payments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.payments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PaymentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PaymentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .payments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.payments>[0]>) {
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
      const { data, error } = await client.v1.payments(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.payments>[0]>) {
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
      const { data, error } = await client.v1.payments(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1ProductTypesQueryOptions(
  options?: Parameters<typeof client.v1.productTypes.get>[0],
) {
  return {
    queryKey: getV1ProductTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.productTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProductTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.productTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.productTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.productTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.productTypes.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ProductTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.productTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ProductTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.productTypes.get({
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

export function getV1ProductsQueryKey() {
  return ['v1', '/v1/products'] as const
}

export function getV1ProductsQueryOptions(options?: Parameters<typeof client.v1.products.get>[0]) {
  return {
    queryKey: getV1ProductsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Products<
  TData = Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ProductsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ProductsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.products.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.products.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.products.post>[0]
            options?: Parameters<typeof client.v1.products.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.products.batch.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.products.batch.put>[0]
            options?: Parameters<typeof client.v1.products.batch.put>[1]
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

export function getV1ProductsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.products>[0]>,
) {
  return ['v1', '/v1/products/{id}', toValue(params)] as const
}

export function getV1ProductsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.products>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.products>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProductsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .products(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.products>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProductsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProductsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .products(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.products>[0]>) {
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
      const { data, error } = await client.v1.products(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.products>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.products>[0]>) {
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
      const { data, error } = await client.v1.products(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.products>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1PurchasesQueryOptions(
  options?: Parameters<typeof client.v1.purchases.get>[0],
) {
  return {
    queryKey: getV1PurchasesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.purchases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Purchases<
  TData = Extract<Awaited<ReturnType<typeof client.v1.purchases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.purchases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.purchases.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.purchases.get>>, { error: null }>['data'],
          ReturnType<typeof getV1PurchasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.purchases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1PurchasesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.purchases.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.purchases.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.purchases.post>[0]
            options?: Parameters<typeof client.v1.purchases.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.purchases.batch.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.purchases.batch.put>[0]
            options?: Parameters<typeof client.v1.purchases.batch.put>[1]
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

export function getV1PurchasesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.purchases>[0]>,
) {
  return ['v1', '/v1/purchases/{id}', toValue(params)] as const
}

export function getV1PurchasesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.purchases>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.purchases>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PurchasesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .purchases(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.purchases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.purchases>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PurchasesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.purchases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PurchasesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .purchases(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.purchases>[0]>) {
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
      const { data, error } = await client.v1.purchases(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.purchases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.purchases>[0]>) {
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
      const { data, error } = await client.v1.purchases(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.purchases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1QuotesQueryOptions(options?: Parameters<typeof client.v1.quotes.get>[0]) {
  return {
    queryKey: getV1QuotesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.quotes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Quotes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.quotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.quotes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.quotes.get>>, { error: null }>['data'],
          ReturnType<typeof getV1QuotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1QuotesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.quotes.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.quotes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.quotes.post>[0]
            options?: Parameters<typeof client.v1.quotes.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.quotes.batch.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.quotes.batch.put>[0]
            options?: Parameters<typeof client.v1.quotes.batch.put>[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.quotes.close>[0]>) {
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
      const { data, error } = await client.v1.quotes.close(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.quotes.close>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.quotes.reopen>[0]>) {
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
      const { data, error } = await client.v1.quotes.reopen(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.quotes.reopen>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1QuotesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.quotes>[0]>,
) {
  return ['v1', '/v1/quotes/{id}', toValue(params)] as const
}

export function getV1QuotesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.quotes>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1QuotesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .quotes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1QuotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1QuotesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1QuotesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .quotes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1QuotesIdMutationKey() {
  return ['v1', '/v1/quotes/{id}', 'PUT'] as const
}

export function getPutV1QuotesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.quotes>[0]>) {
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
      const { data, error } = await client.v1.quotes(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1QuotesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.quotes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.quotes>[0]>) {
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
      const { data, error } = await client.v1.quotes(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1SalesQueryOptions(options?: Parameters<typeof client.v1.sales.get>[0]) {
  return {
    queryKey: getV1SalesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.sales.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Sales<
  TData = Extract<Awaited<ReturnType<typeof client.v1.sales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sales.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.sales.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.sales.get>>, { error: null }>['data'],
          ReturnType<typeof getV1SalesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.sales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SalesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.sales.get({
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

export function getV1SalesCreditNotesQueryKey() {
  return ['v1', '/v1/salesCreditNotes'] as const
}

export function getV1SalesCreditNotesQueryOptions(
  options?: Parameters<typeof client.v1.salesCreditNotes.get>[0],
) {
  return {
    queryKey: getV1SalesCreditNotesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.salesCreditNotes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.salesCreditNotes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.salesCreditNotes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SalesCreditNotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.salesCreditNotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SalesCreditNotesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.salesCreditNotes.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesCreditNotes>[0]>,
) {
  return ['v1', '/v1/salesCreditNotes/{id}', toValue(params)] as const
}

export function getV1SalesCreditNotesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesCreditNotes>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.salesCreditNotes>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SalesCreditNotesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .salesCreditNotes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesCreditNotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.salesCreditNotes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SalesCreditNotesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1SalesCreditNotesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .salesCreditNotes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.salesCreditNotes>[0]>) {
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
      const { data, error } = await client.v1.salesCreditNotes(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesCreditNotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.salesCreditNotes>[0]>) {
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
      const { data, error } = await client.v1
        .salesCreditNotes(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesCreditNotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1SalesEntriesQueryOptions(
  options?: Parameters<typeof client.v1.salesEntries.get>[0],
) {
  return {
    queryKey: getV1SalesEntriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.salesEntries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1SalesEntries<
  TData = Extract<Awaited<ReturnType<typeof client.v1.salesEntries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesEntries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.salesEntries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.salesEntries.get>>, { error: null }>['data'],
          ReturnType<typeof getV1SalesEntriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.salesEntries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SalesEntriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.salesEntries.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.salesEntries.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.salesEntries.post>[0]
            options?: Parameters<typeof client.v1.salesEntries.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1SalesEntriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesEntries>[0]>,
) {
  return ['v1', '/v1/salesEntries/{id}', toValue(params)] as const
}

export function getV1SalesEntriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesEntries>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.salesEntries>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SalesEntriesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .salesEntries(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesEntries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.salesEntries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SalesEntriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.salesEntries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SalesEntriesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .salesEntries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.salesEntries>[0]>) {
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
      const { data, error } = await client.v1.salesEntries(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesEntries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.salesEntries>[0]>) {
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
      const { data, error } = await client.v1.salesEntries(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesEntries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1SalesInvoicesQueryOptions(
  options?: Parameters<typeof client.v1.salesInvoices.get>[0],
) {
  return {
    queryKey: getV1SalesInvoicesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.salesInvoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1SalesInvoices<
  TData = Extract<Awaited<ReturnType<typeof client.v1.salesInvoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesInvoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.salesInvoices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.salesInvoices.get>>, { error: null }>['data'],
          ReturnType<typeof getV1SalesInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.salesInvoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SalesInvoicesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.salesInvoices.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.salesInvoices.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.salesInvoices.post>[0]
            options?: Parameters<typeof client.v1.salesInvoices.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                typeof client.v1.salesInvoices.createSaleInvoiceWithGeneratingReference.post
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesInvoices>[0]>,
) {
  return ['v1', '/v1/salesInvoices/{id}', toValue(params)] as const
}

export function getV1SalesInvoicesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesInvoices>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.salesInvoices>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SalesInvoicesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .salesInvoices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesInvoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.salesInvoices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SalesInvoicesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.salesInvoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SalesInvoicesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .salesInvoices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.salesInvoices>[0]>) {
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
      const { data, error } = await client.v1.salesInvoices(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesInvoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.salesInvoices>[0]>) {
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
      const { data, error } = await client.v1.salesInvoices(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesInvoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1SalesRepsQueryOptions(
  options?: Parameters<typeof client.v1.salesReps.get>[0],
) {
  return {
    queryKey: getV1SalesRepsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.salesReps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1SalesReps<
  TData = Extract<Awaited<ReturnType<typeof client.v1.salesReps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesReps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.salesReps.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.salesReps.get>>, { error: null }>['data'],
          ReturnType<typeof getV1SalesRepsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.salesReps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SalesRepsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.salesReps.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.salesReps.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.salesReps.post>[0]
            options?: Parameters<typeof client.v1.salesReps.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.salesReps.batch.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.salesReps.batch.put>[0]
            options?: Parameters<typeof client.v1.salesReps.batch.put>[1]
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

export function getV1SalesRepsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesReps>[0]>,
) {
  return ['v1', '/v1/salesReps/{id}', toValue(params)] as const
}

export function getV1SalesRepsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesReps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.salesReps>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SalesRepsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .salesReps(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesReps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.salesReps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SalesRepsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.salesReps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SalesRepsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .salesReps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.salesReps>[0]>) {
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
      const { data, error } = await client.v1.salesReps(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesReps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.salesReps>[0]>) {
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
      const { data, error } = await client.v1.salesReps(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.salesReps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1SuppliersQueryOptions(
  options?: Parameters<typeof client.v1.suppliers.get>[0],
) {
  return {
    queryKey: getV1SuppliersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.suppliers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Suppliers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.suppliers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.suppliers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.suppliers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.suppliers.get>>, { error: null }>['data'],
          ReturnType<typeof getV1SuppliersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.suppliers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SuppliersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.suppliers.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.suppliers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.suppliers.post>[0]
            options?: Parameters<typeof client.v1.suppliers.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.suppliers.batch.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.suppliers.batch.put>[0]
            options?: Parameters<typeof client.v1.suppliers.batch.put>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.suppliers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.suppliers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/suppliers/{id}', toValue(params), keyArgs] as const
}

export function getV1SuppliersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.suppliers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.suppliers>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SuppliersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .suppliers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.suppliers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SuppliersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.suppliers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SuppliersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .suppliers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.suppliers>[0]>) {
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
      const { data, error } = await client.v1.suppliers(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.suppliers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.suppliers>[0]>) {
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
      const { data, error } = await client.v1.suppliers(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.suppliers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.suppliers>[0]>,
) {
  return ['v1', '/v1/suppliers/{itemId}/accountTrans', toValue(params)] as const
}

export function getV1SuppliersItemIdAccountTransQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.suppliers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.suppliers>['accountTrans']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SuppliersItemIdAccountTransQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .suppliers(toValue(params))
        .accountTrans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.suppliers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['accountTrans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['accountTrans']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SuppliersItemIdAccountTransQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1SuppliersItemIdAccountTransQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .suppliers(toValue(params))
          .accountTrans.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1SuppliersItemIdOpeningBalanceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.suppliers>[0]>,
) {
  return ['v1', '/v1/suppliers/{itemId}/openingBalance', toValue(params)] as const
}

export function getV1SuppliersItemIdOpeningBalanceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.suppliers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.suppliers>['openingBalance']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SuppliersItemIdOpeningBalanceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .suppliers(toValue(params))
        .openingBalance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.suppliers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SuppliersItemIdOpeningBalanceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1SuppliersItemIdOpeningBalanceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .suppliers(toValue(params))
          .openingBalance.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1SuppliersItemIdOpeningBalanceListQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.suppliers>[0]>,
) {
  return ['v1', '/v1/suppliers/{itemId}/openingBalanceList', toValue(params)] as const
}

export function getV1SuppliersItemIdOpeningBalanceListQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.suppliers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.suppliers>['openingBalanceList']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SuppliersItemIdOpeningBalanceListQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .suppliers(toValue(params))
        .openingBalanceList.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.suppliers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalanceList']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.suppliers>['openingBalanceList']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SuppliersItemIdOpeningBalanceListQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1SuppliersItemIdOpeningBalanceListQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .suppliers(toValue(params))
          .openingBalanceList.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1UserDefinedFieldsQueryKey() {
  return ['v1', '/v1/userDefinedFields'] as const
}

export function getV1UserDefinedFieldsQueryOptions(
  options?: Parameters<typeof client.v1.userDefinedFields.get>[0],
) {
  return {
    queryKey: getV1UserDefinedFieldsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.userDefinedFields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.userDefinedFields.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.userDefinedFields.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UserDefinedFieldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.userDefinedFields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1UserDefinedFieldsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.userDefinedFields.get({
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

export function getV1VatAnalysisTypesQueryKey() {
  return ['v1', '/v1/vatAnalysisTypes'] as const
}

export function getV1VatAnalysisTypesQueryOptions(
  options?: Parameters<typeof client.v1.vatAnalysisTypes.get>[0],
) {
  return {
    queryKey: getV1VatAnalysisTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.vatAnalysisTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.vatAnalysisTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.vatAnalysisTypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1VatAnalysisTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.vatAnalysisTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1VatAnalysisTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.vatAnalysisTypes.get({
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

export function getV1VatCategoriesQueryKey() {
  return ['v1', '/v1/vatCategories'] as const
}

export function getV1VatCategoriesQueryOptions(
  options?: Parameters<typeof client.v1.vatCategories.get>[0],
) {
  return {
    queryKey: getV1VatCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.vatCategories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1VatCategories<
  TData = Extract<Awaited<ReturnType<typeof client.v1.vatCategories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vatCategories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.vatCategories.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.vatCategories.get>>, { error: null }>['data'],
          ReturnType<typeof getV1VatCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.vatCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1VatCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.vatCategories.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1VatRatesQueryOptions(options?: Parameters<typeof client.v1.vatRates.get>[0]) {
  return {
    queryKey: getV1VatRatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.vatRates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1VatRates<
  TData = Extract<Awaited<ReturnType<typeof client.v1.vatRates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vatRates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.vatRates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.vatRates.get>>, { error: null }>['data'],
          ReturnType<typeof getV1VatRatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.vatRates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1VatRatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.vatRates.get({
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

export function getV1VatTypesQueryKey() {
  return ['v1', '/v1/vatTypes'] as const
}

export function getV1VatTypesQueryOptions(options?: Parameters<typeof client.v1.vatTypes.get>[0]) {
  return {
    queryKey: getV1VatTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.vatTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1VatTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.vatTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vatTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.vatTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.vatTypes.get>>, { error: null }>['data'],
          ReturnType<typeof getV1VatTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.vatTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1VatTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.vatTypes.get({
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
