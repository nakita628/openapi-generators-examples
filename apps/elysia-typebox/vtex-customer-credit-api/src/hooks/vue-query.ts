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

export function getApiKey() {
  return ['api'] as const
}

export function getApiCreditcontrolAccountsQueryKey() {
  return ['api', '/api/creditcontrol/accounts'] as const
}

export function getApiCreditcontrolAccountsQueryOptions(
  options: Parameters<typeof client.api.creditcontrol.accounts.get>[0],
) {
  return {
    queryKey: getApiCreditcontrolAccountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.creditcontrol.accounts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCreditcontrolAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.creditcontrol.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.accounts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.creditcontrol.accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.creditcontrol.accounts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCreditcontrolAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.creditcontrol.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCreditcontrolAccountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.creditcontrol.accounts.get({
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

export function getPostApiCreditcontrolAccountsMutationKey() {
  return ['api', '/api/creditcontrol/accounts', 'POST'] as const
}

export function getPostApiCreditcontrolAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.accounts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.creditcontrol.accounts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.creditcontrol.accounts.post>[0]
      options: Parameters<typeof client.api.creditcontrol.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCreditcontrolAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCreditcontrolAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.accounts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.creditcontrol.accounts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.creditcontrol.accounts.post>[0]
            options: Parameters<typeof client.api.creditcontrol.accounts.post>[1]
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
  const mutationDefaults = getPostApiCreditcontrolAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiCreditcontrolAccountsAccountIdMutationKey() {
  return ['api', '/api/creditcontrol/accounts/{accountId}', 'PUT'] as const
}

export function getPutApiCreditcontrolAccountsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCreditcontrolAccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCreditcontrolAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[1]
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
  const mutationDefaults = getPutApiCreditcontrolAccountsAccountIdMutationOptions<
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

export function getApiCreditcontrolAccountsCreditAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
) {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}', toValue(params)] as const
}

export function getApiCreditcontrolAccountsCreditAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCreditcontrolAccountsCreditAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCreditcontrolAccountsCreditAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCreditcontrolAccountsCreditAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCreditcontrolAccountsCreditAccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiCreditcontrolAccountsCreditAccountIdMutationKey() {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}', 'PUT'] as const
}

export function getPutApiCreditcontrolAccountsCreditAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCreditcontrolAccountsCreditAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCreditcontrolAccountsCreditAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[1]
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
  const mutationDefaults = getPutApiCreditcontrolAccountsCreditAccountIdMutationOptions<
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

export function getDeleteApiCreditcontrolAccountsCreditAccountIdMutationKey() {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}', 'DELETE'] as const
}

export function getDeleteApiCreditcontrolAccountsCreditAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCreditcontrolAccountsCreditAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiCreditcontrolAccountsCreditAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['delete']>[1]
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
  const mutationDefaults = getDeleteApiCreditcontrolAccountsCreditAccountIdMutationOptions<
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

export function getPutApiCreditcontrolAccountsCreditAccountIdCreditlimitMutationKey() {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}/creditlimit', 'PUT'] as const
}

export function getPutApiCreditcontrolAccountsCreditAccountIdCreditlimitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['creditlimit']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['creditlimit']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.creditcontrol.accounts>['creditlimit']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.creditcontrol.accounts>['creditlimit']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCreditcontrolAccountsCreditAccountIdCreditlimitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .creditlimit.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCreditcontrolAccountsCreditAccountIdCreditlimit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['creditlimit']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['creditlimit']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.creditcontrol.accounts>['creditlimit']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.creditcontrol.accounts>['creditlimit']['put']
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
  const mutationDefaults = getPutApiCreditcontrolAccountsCreditAccountIdCreditlimitMutationOptions<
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

export function getPostApiCreditcontrolAccountsCreditAccountIdHoldersMutationKey() {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}/holders', 'POST'] as const
}

export function getPostApiCreditcontrolAccountsCreditAccountIdHoldersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['holders']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.api.creditcontrol.accounts>['holders']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCreditcontrolAccountsCreditAccountIdHoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .holders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCreditcontrolAccountsCreditAccountIdHolders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.creditcontrol.accounts>['holders']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.creditcontrol.accounts>['holders']['post']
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
  const mutationDefaults = getPostApiCreditcontrolAccountsCreditAccountIdHoldersMutationOptions<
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

export function getDeleteApiCreditcontrolAccountsCreditAccountIdHoldersHolderIdMutationKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/holders/{holderId}',
    'DELETE',
  ] as const
}

export function getDeleteApiCreditcontrolAccountsCreditAccountIdHoldersHolderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCreditcontrolAccountsCreditAccountIdHoldersHolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .holders(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiCreditcontrolAccountsCreditAccountIdHoldersHolderId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.creditcontrol.accounts>['holders']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>['delete']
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
    getDeleteApiCreditcontrolAccountsCreditAccountIdHoldersHolderIdMutationOptions<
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

export function getApiCreditcontrolAccountsCreditAccountIdInvoicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
) {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}/invoices', toValue(params)] as const
}

export function getApiCreditcontrolAccountsCreditAccountIdInvoicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCreditcontrolAccountsCreditAccountIdInvoicesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .invoices.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCreditcontrolAccountsCreditAccountIdInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCreditcontrolAccountsCreditAccountIdInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCreditcontrolAccountsCreditAccountIdInvoicesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(toValue(params))
          .invoices.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0]
  >,
) {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .invoices(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(toValue(params))
          .invoices(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdMutationKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}',
    'PUT',
  ] as const
}

export function getPutApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .invoices(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['put']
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
    getPutApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdMutationOptions<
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

export function getDeleteApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdMutationKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}',
    'DELETE',
  ] as const
}

export function getDeleteApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .invoices(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['delete']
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
    getDeleteApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdMutationOptions<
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

export function getPostApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPaymentsMutationKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}/payments',
    'POST',
  ] as const
}

export function getPostApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPaymentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
        >['payments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
          >['payments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
        >['payments']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
        >['payments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .invoices(toValue(params2))
        .payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPayments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
        >['payments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
                >['payments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
              >['payments']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
              >['payments']['post']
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
    getPostApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPaymentsMutationOptions<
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

export function getPutApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPostponementMutationKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}/postponement',
    'PUT',
  ] as const
}

export function getPutApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPostponementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
        >['postponement']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
          >['postponement']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
        >['postponement']['put']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
        >['postponement']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPostponementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .invoices(toValue(params2))
        .postponement.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPostponement<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
        >['postponement']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
                >['postponement']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
              >['postponement']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
              >['postponement']['put']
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
    getPutApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPostponementMutationOptions<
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

export function getApiCreditcontrolAccountsCreditAccountIdStatementsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
) {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/statements',
    toValue(params),
  ] as const
}

export function getApiCreditcontrolAccountsCreditAccountIdStatementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['statements']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCreditcontrolAccountsCreditAccountIdStatementsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .statements.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCreditcontrolAccountsCreditAccountIdStatements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCreditcontrolAccountsCreditAccountIdStatementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.creditcontrol.accounts>['statements']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiCreditcontrolAccountsCreditAccountIdStatementsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(toValue(params))
          .statements.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiCreditcontrolAccountsCreditAccountIdStatementsStatementIdMutationKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/statements/{statementId}',
    'PUT',
  ] as const
}

export function getPutApiCreditcontrolAccountsCreditAccountIdStatementsStatementIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCreditcontrolAccountsCreditAccountIdStatementsStatementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .statements(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCreditcontrolAccountsCreditAccountIdStatementsStatementId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.creditcontrol.accounts>['statements']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>['put']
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
    getPutApiCreditcontrolAccountsCreditAccountIdStatementsStatementIdMutationOptions<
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

export function getPutApiCreditcontrolAccountsCreditAccountIdToleranceMutationKey() {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}/tolerance', 'PUT'] as const
}

export function getPutApiCreditcontrolAccountsCreditAccountIdToleranceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['tolerance']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['tolerance']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['tolerance']['put']>[0]
      options: Parameters<
        ReturnType<typeof client.api.creditcontrol.accounts>['tolerance']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCreditcontrolAccountsCreditAccountIdToleranceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .tolerance.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCreditcontrolAccountsCreditAccountIdTolerance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['tolerance']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['tolerance']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.creditcontrol.accounts>['tolerance']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.creditcontrol.accounts>['tolerance']['put']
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
  const mutationDefaults = getPutApiCreditcontrolAccountsCreditAccountIdToleranceMutationOptions<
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

export function getPostApiCreditcontrolAccountsCreditAccountIdTransactionMutationKey() {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}/transaction', 'POST'] as const
}

export function getPostApiCreditcontrolAccountsCreditAccountIdTransactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transaction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.creditcontrol.accounts>['transaction']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.creditcontrol.accounts>['transaction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCreditcontrolAccountsCreditAccountIdTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCreditcontrolAccountsCreditAccountIdTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['transaction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.creditcontrol.accounts>['transaction']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.creditcontrol.accounts>['transaction']['post']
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
  const mutationDefaults = getPostApiCreditcontrolAccountsCreditAccountIdTransactionMutationOptions<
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

export function getPutApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdMutationKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/transactions/{transactionId}',
    'PUT',
  ] as const
}

export function getPutApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .transactions(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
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
    getPutApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdMutationOptions<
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

export function getDeleteApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdMutationKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/transactions/{transactionId}',
    'DELETE',
  ] as const
}

export function getDeleteApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .transactions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
              >['delete']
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
    getDeleteApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdMutationOptions<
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

export function getPostApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdRefundsMutationKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/transactions/{transactionId}/refunds',
    'POST',
  ] as const
}

export function getPostApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdRefundsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
        >['refunds']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
          >['refunds']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
        >['refunds']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
        >['refunds']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdRefundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .transactions(toValue(params2))
        .refunds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdRefunds<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
        >['refunds']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
                >['refunds']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
              >['refunds']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
              >['refunds']['post']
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
    getPostApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdRefundsMutationOptions<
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

export function getPutApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdSettlementMutationKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/transactions/{transactionId}/settlement',
    'PUT',
  ] as const
}

export function getPutApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdSettlementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
        >['settlement']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
          >['settlement']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
        >['settlement']['put']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
        >['settlement']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdSettlementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(toValue(params))
        .transactions(toValue(params2))
        .settlement.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdSettlement<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
        >['settlement']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.creditcontrol.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
                >['settlement']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
              >['settlement']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
              >['settlement']['put']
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
    getPutApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdSettlementMutationOptions<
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

export function getApiCreditcontrolInvoicesQueryKey(
  options: Parameters<typeof client.api.creditcontrol.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/creditcontrol/invoices', keyArgs] as const
}

export function getApiCreditcontrolInvoicesQueryOptions(
  options: Parameters<typeof client.api.creditcontrol.invoices.get>[0],
) {
  return {
    queryKey: getApiCreditcontrolInvoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.creditcontrol.invoices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCreditcontrolInvoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.creditcontrol.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.invoices.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.creditcontrol.invoices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.creditcontrol.invoices.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCreditcontrolInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.creditcontrol.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCreditcontrolInvoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.creditcontrol.invoices.get({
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

export function getApiCreditcontrolStoreconfigQueryKey() {
  return ['api', '/api/creditcontrol/storeconfig'] as const
}

export function getApiCreditcontrolStoreconfigQueryOptions(
  options: Parameters<typeof client.api.creditcontrol.storeconfig.get>[0],
) {
  return {
    queryKey: getApiCreditcontrolStoreconfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.creditcontrol.storeconfig.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCreditcontrolStoreconfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCreditcontrolStoreconfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.creditcontrol.storeconfig.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCreditcontrolStoreconfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.creditcontrol.storeconfig.get({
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

export function getPutApiCreditcontrolStoreconfigMutationKey() {
  return ['api', '/api/creditcontrol/storeconfig', 'PUT'] as const
}

export function getPutApiCreditcontrolStoreconfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.creditcontrol.storeconfig.put>[0]
      options: Parameters<typeof client.api.creditcontrol.storeconfig.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCreditcontrolStoreconfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.creditcontrol.storeconfig.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCreditcontrolStoreconfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.creditcontrol.storeconfig.put>[0]
            options: Parameters<typeof client.api.creditcontrol.storeconfig.put>[1]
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
  const mutationDefaults = getPutApiCreditcontrolStoreconfigMutationOptions<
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
