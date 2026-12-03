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

export function getAccountingKey() {
  return ['accounting'] as const
}

export function getAccountingBalanceSheetQueryKey(
  options: Parameters<(typeof client.accounting)['balance-sheet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/balance-sheet', keyArgs] as const
}

export function getAccountingBalanceSheetQueryOptions(
  options: Parameters<(typeof client.accounting)['balance-sheet']['get']>[0],
) {
  return {
    queryKey: getAccountingBalanceSheetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting['balance-sheet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingBalanceSheet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['balance-sheet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['balance-sheet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['balance-sheet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['balance-sheet']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingBalanceSheetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.accounting)['balance-sheet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountingBalanceSheetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting['balance-sheet'].get({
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

export function getAccountingBillsQueryKey(
  options: Parameters<typeof client.accounting.bills.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/bills', keyArgs] as const
}

export function getAccountingBillsQueryOptions(
  options: Parameters<typeof client.accounting.bills.get>[0],
) {
  return {
    queryKey: getAccountingBillsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting.bills.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingBills<
  TData = Extract<Awaited<ReturnType<typeof client.accounting.bills.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.bills.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.accounting.bills.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.accounting.bills.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountingBillsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.accounting.bills.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountingBillsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting.bills.get({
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

export function getPostAccountingBillsMutationKey() {
  return ['accounting', '/accounting/bills', 'POST'] as const
}

export function getPostAccountingBillsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.bills.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounting.bills.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounting.bills.post>[0]
      options: Parameters<typeof client.accounting.bills.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingBillsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.bills.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingBills<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.bills.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounting.bills.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.accounting.bills.post>[0]
            options: Parameters<typeof client.accounting.bills.post>[1]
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
  const mutationDefaults = getPostAccountingBillsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountingBillsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.bills>[0]>,
  options: Parameters<ReturnType<typeof client.accounting.bills>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/bills/{id}', toValue(params), keyArgs] as const
}

export function getAccountingBillsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.bills>[0]>,
  options: Parameters<ReturnType<typeof client.accounting.bills>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountingBillsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting
        .bills(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingBillsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.bills>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingBillsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounting.bills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountingBillsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting
          .bills(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAccountingBillsIdMutationKey() {
  return ['accounting', '/accounting/bills/{id}', 'DELETE'] as const
}

export function getDeleteAccountingBillsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.bills>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounting.bills>['delete']>[0]
      options: Parameters<ReturnType<typeof client.accounting.bills>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountingBillsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.bills(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountingBillsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.bills>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.accounting.bills>['delete']>[0]
            options: Parameters<ReturnType<typeof client.accounting.bills>['delete']>[1]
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
  const mutationDefaults = getDeleteAccountingBillsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAccountingBillsIdMutationKey() {
  return ['accounting', '/accounting/bills/{id}', 'PATCH'] as const
}

export function getPatchAccountingBillsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.bills>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounting.bills>['patch']>[0]
      options: Parameters<ReturnType<typeof client.accounting.bills>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountingBillsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.bills(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountingBillsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.bills>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounting.bills>['patch']>[0]
            options: Parameters<ReturnType<typeof client.accounting.bills>['patch']>[1]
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
  const mutationDefaults = getPatchAccountingBillsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountingCompanyInfoQueryKey(
  options: Parameters<(typeof client.accounting)['company-info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/company-info', keyArgs] as const
}

export function getAccountingCompanyInfoQueryOptions(
  options: Parameters<(typeof client.accounting)['company-info']['get']>[0],
) {
  return {
    queryKey: getAccountingCompanyInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting['company-info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingCompanyInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['company-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['company-info']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['company-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['company-info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingCompanyInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.accounting)['company-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountingCompanyInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting['company-info'].get({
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

export function getAccountingCreditNotesQueryKey(
  options: Parameters<(typeof client.accounting)['credit-notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/credit-notes', keyArgs] as const
}

export function getAccountingCreditNotesQueryOptions(
  options: Parameters<(typeof client.accounting)['credit-notes']['get']>[0],
) {
  return {
    queryKey: getAccountingCreditNotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting['credit-notes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingCreditNotes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['credit-notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['credit-notes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['credit-notes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['credit-notes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingCreditNotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.accounting)['credit-notes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountingCreditNotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting['credit-notes'].get({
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

export function getPostAccountingCreditNotesMutationKey() {
  return ['accounting', '/accounting/credit-notes', 'POST'] as const
}

export function getPostAccountingCreditNotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['credit-notes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['credit-notes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.accounting)['credit-notes']['post']>[0]
      options: Parameters<(typeof client.accounting)['credit-notes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingCreditNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting['credit-notes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingCreditNotes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['credit-notes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['credit-notes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.accounting)['credit-notes']['post']>[0]
            options: Parameters<(typeof client.accounting)['credit-notes']['post']>[1]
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
  const mutationDefaults = getPostAccountingCreditNotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountingCreditNotesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['credit-notes']>[0]>,
  options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/credit-notes/{id}', toValue(params), keyArgs] as const
}

export function getAccountingCreditNotesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['credit-notes']>[0]>,
  options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountingCreditNotesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting['credit-notes'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingCreditNotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['credit-notes']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingCreditNotesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountingCreditNotesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting['credit-notes'](toValue(params)).get({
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

export function getDeleteAccountingCreditNotesIdMutationKey() {
  return ['accounting', '/accounting/credit-notes/{id}', 'DELETE'] as const
}

export function getDeleteAccountingCreditNotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['credit-notes']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountingCreditNotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting['credit-notes'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountingCreditNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['credit-notes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['delete']>[1]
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
  const mutationDefaults = getDeleteAccountingCreditNotesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAccountingCreditNotesIdMutationKey() {
  return ['accounting', '/accounting/credit-notes/{id}', 'PATCH'] as const
}

export function getPatchAccountingCreditNotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['credit-notes']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountingCreditNotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting['credit-notes'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountingCreditNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['credit-notes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['patch']>[0]
            options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['patch']>[1]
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
  const mutationDefaults = getPatchAccountingCreditNotesIdMutationOptions<TError, TOnMutateResult>(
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

export function getAccountingCustomersQueryKey(
  options: Parameters<typeof client.accounting.customers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/customers', keyArgs] as const
}

export function getAccountingCustomersQueryOptions(
  options: Parameters<typeof client.accounting.customers.get>[0],
) {
  return {
    queryKey: getAccountingCustomersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting.customers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingCustomers<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.customers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounting.customers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.accounting.customers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingCustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.accounting.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountingCustomersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting.customers.get({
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

export function getPostAccountingCustomersMutationKey() {
  return ['accounting', '/accounting/customers', 'POST'] as const
}

export function getPostAccountingCustomersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounting.customers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounting.customers.post>[0]
      options: Parameters<typeof client.accounting.customers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingCustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounting.customers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.accounting.customers.post>[0]
            options: Parameters<typeof client.accounting.customers.post>[1]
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
  const mutationDefaults = getPostAccountingCustomersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountingCustomersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers>[0]>,
  options: Parameters<ReturnType<typeof client.accounting.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/customers/{id}', toValue(params), keyArgs] as const
}

export function getAccountingCustomersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers>[0]>,
  options: Parameters<ReturnType<typeof client.accounting.customers>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountingCustomersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting
        .customers(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingCustomersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingCustomersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounting.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountingCustomersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting
          .customers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAccountingCustomersIdMutationKey() {
  return ['accounting', '/accounting/customers/{id}', 'DELETE'] as const
}

export function getDeleteAccountingCustomersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounting.customers>['delete']>[0]
      options: Parameters<ReturnType<typeof client.accounting.customers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountingCustomersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting
        .customers(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountingCustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.accounting.customers>['delete']>[0]
            options: Parameters<ReturnType<typeof client.accounting.customers>['delete']>[1]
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
  const mutationDefaults = getDeleteAccountingCustomersIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAccountingCustomersIdMutationKey() {
  return ['accounting', '/accounting/customers/{id}', 'PATCH'] as const
}

export function getPatchAccountingCustomersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounting.customers>['patch']>[0]
      options: Parameters<ReturnType<typeof client.accounting.customers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountingCustomersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting
        .customers(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountingCustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounting.customers>['patch']>[0]
            options: Parameters<ReturnType<typeof client.accounting.customers>['patch']>[1]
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
  const mutationDefaults = getPatchAccountingCustomersIdMutationOptions<TError, TOnMutateResult>(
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

export function getAccountingInvoiceItemsQueryKey(
  options: Parameters<(typeof client.accounting)['invoice-items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/invoice-items', keyArgs] as const
}

export function getAccountingInvoiceItemsQueryOptions(
  options: Parameters<(typeof client.accounting)['invoice-items']['get']>[0],
) {
  return {
    queryKey: getAccountingInvoiceItemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting['invoice-items'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingInvoiceItems<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['invoice-items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['invoice-items']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['invoice-items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['invoice-items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingInvoiceItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.accounting)['invoice-items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountingInvoiceItemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting['invoice-items'].get({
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

export function getPostAccountingInvoiceItemsMutationKey() {
  return ['accounting', '/accounting/invoice-items', 'POST'] as const
}

export function getPostAccountingInvoiceItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['invoice-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['invoice-items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.accounting)['invoice-items']['post']>[0]
      options: Parameters<(typeof client.accounting)['invoice-items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingInvoiceItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting['invoice-items'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingInvoiceItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['invoice-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['invoice-items']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.accounting)['invoice-items']['post']>[0]
            options: Parameters<(typeof client.accounting)['invoice-items']['post']>[1]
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
  const mutationDefaults = getPostAccountingInvoiceItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountingInvoiceItemsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['invoice-items']>[0]>,
  options: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/invoice-items/{id}', toValue(params), keyArgs] as const
}

export function getAccountingInvoiceItemsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['invoice-items']>[0]>,
  options: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountingInvoiceItemsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting['invoice-items'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingInvoiceItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['invoice-items']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingInvoiceItemsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountingInvoiceItemsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting['invoice-items'](toValue(params)).get({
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

export function getDeleteAccountingInvoiceItemsIdMutationKey() {
  return ['accounting', '/accounting/invoice-items/{id}', 'DELETE'] as const
}

export function getDeleteAccountingInvoiceItemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['invoice-items']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountingInvoiceItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting['invoice-items'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountingInvoiceItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['invoice-items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['delete']>[0]
            options: Parameters<
              ReturnType<(typeof client.accounting)['invoice-items']>['delete']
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
  const mutationDefaults = getDeleteAccountingInvoiceItemsIdMutationOptions<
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

export function getPatchAccountingInvoiceItemsIdMutationKey() {
  return ['accounting', '/accounting/invoice-items/{id}', 'PATCH'] as const
}

export function getPatchAccountingInvoiceItemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['invoice-items']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountingInvoiceItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting['invoice-items'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountingInvoiceItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['invoice-items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['patch']>[0]
            options: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['patch']>[1]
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
  const mutationDefaults = getPatchAccountingInvoiceItemsIdMutationOptions<TError, TOnMutateResult>(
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

export function getAccountingInvoicesQueryKey(
  options: Parameters<typeof client.accounting.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/invoices', keyArgs] as const
}

export function getAccountingInvoicesQueryOptions(
  options: Parameters<typeof client.accounting.invoices.get>[0],
) {
  return {
    queryKey: getAccountingInvoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting.invoices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingInvoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.invoices.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounting.invoices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.accounting.invoices.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.accounting.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountingInvoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting.invoices.get({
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

export function getPostAccountingInvoicesMutationKey() {
  return ['accounting', '/accounting/invoices', 'POST'] as const
}

export function getPostAccountingInvoicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounting.invoices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounting.invoices.post>[0]
      options: Parameters<typeof client.accounting.invoices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounting.invoices.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.accounting.invoices.post>[0]
            options: Parameters<typeof client.accounting.invoices.post>[1]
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
  const mutationDefaults = getPostAccountingInvoicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountingInvoicesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.invoices>[0]>,
  options: Parameters<ReturnType<typeof client.accounting.invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/invoices/{id}', toValue(params), keyArgs] as const
}

export function getAccountingInvoicesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.invoices>[0]>,
  options: Parameters<ReturnType<typeof client.accounting.invoices>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountingInvoicesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting
        .invoices(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingInvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.invoices>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingInvoicesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounting.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountingInvoicesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting
          .invoices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAccountingInvoicesIdMutationKey() {
  return ['accounting', '/accounting/invoices/{id}', 'DELETE'] as const
}

export function getDeleteAccountingInvoicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounting.invoices>['delete']>[0]
      options: Parameters<ReturnType<typeof client.accounting.invoices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountingInvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting
        .invoices(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountingInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.accounting.invoices>['delete']>[0]
            options: Parameters<ReturnType<typeof client.accounting.invoices>['delete']>[1]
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
  const mutationDefaults = getDeleteAccountingInvoicesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAccountingInvoicesIdMutationKey() {
  return ['accounting', '/accounting/invoices/{id}', 'PATCH'] as const
}

export function getPatchAccountingInvoicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounting.invoices>['patch']>[0]
      options: Parameters<ReturnType<typeof client.accounting.invoices>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountingInvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.invoices(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountingInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounting.invoices>['patch']>[0]
            options: Parameters<ReturnType<typeof client.accounting.invoices>['patch']>[1]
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
  const mutationDefaults = getPatchAccountingInvoicesIdMutationOptions<TError, TOnMutateResult>(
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

export function getAccountingJournalEntriesQueryKey(
  options: Parameters<(typeof client.accounting)['journal-entries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/journal-entries', keyArgs] as const
}

export function getAccountingJournalEntriesQueryOptions(
  options: Parameters<(typeof client.accounting)['journal-entries']['get']>[0],
) {
  return {
    queryKey: getAccountingJournalEntriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting['journal-entries'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingJournalEntries<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['journal-entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['journal-entries']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['journal-entries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['journal-entries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingJournalEntriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.accounting)['journal-entries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountingJournalEntriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting['journal-entries'].get({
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

export function getPostAccountingJournalEntriesMutationKey() {
  return ['accounting', '/accounting/journal-entries', 'POST'] as const
}

export function getPostAccountingJournalEntriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['journal-entries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['journal-entries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.accounting)['journal-entries']['post']>[0]
      options: Parameters<(typeof client.accounting)['journal-entries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingJournalEntriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting['journal-entries'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingJournalEntries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['journal-entries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['journal-entries']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.accounting)['journal-entries']['post']>[0]
            options: Parameters<(typeof client.accounting)['journal-entries']['post']>[1]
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
  const mutationDefaults = getPostAccountingJournalEntriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountingJournalEntriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['journal-entries']>[0]>,
  options: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/journal-entries/{id}', toValue(params), keyArgs] as const
}

export function getAccountingJournalEntriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['journal-entries']>[0]>,
  options: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountingJournalEntriesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting['journal-entries'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingJournalEntriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['journal-entries']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingJournalEntriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountingJournalEntriesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting['journal-entries'](toValue(params)).get({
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

export function getDeleteAccountingJournalEntriesIdMutationKey() {
  return ['accounting', '/accounting/journal-entries/{id}', 'DELETE'] as const
}

export function getDeleteAccountingJournalEntriesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['journal-entries']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountingJournalEntriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting['journal-entries'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountingJournalEntriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['journal-entries']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.accounting)['journal-entries']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.accounting)['journal-entries']>['delete']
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
  const mutationDefaults = getDeleteAccountingJournalEntriesIdMutationOptions<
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

export function getPatchAccountingJournalEntriesIdMutationKey() {
  return ['accounting', '/accounting/journal-entries/{id}', 'PATCH'] as const
}

export function getPatchAccountingJournalEntriesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['journal-entries']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountingJournalEntriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting['journal-entries'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountingJournalEntriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['journal-entries']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['patch']>[0]
            options: Parameters<
              ReturnType<(typeof client.accounting)['journal-entries']>['patch']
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
  const mutationDefaults = getPatchAccountingJournalEntriesIdMutationOptions<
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

export function getAccountingLedgerAccountsQueryKey(
  options: Parameters<(typeof client.accounting)['ledger-accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/ledger-accounts', keyArgs] as const
}

export function getAccountingLedgerAccountsQueryOptions(
  options: Parameters<(typeof client.accounting)['ledger-accounts']['get']>[0],
) {
  return {
    queryKey: getAccountingLedgerAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting['ledger-accounts'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingLedgerAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingLedgerAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.accounting)['ledger-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountingLedgerAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting['ledger-accounts'].get({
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

export function getPostAccountingLedgerAccountsMutationKey() {
  return ['accounting', '/accounting/ledger-accounts', 'POST'] as const
}

export function getPostAccountingLedgerAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.accounting)['ledger-accounts']['post']>[0]
      options: Parameters<(typeof client.accounting)['ledger-accounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingLedgerAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting['ledger-accounts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingLedgerAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.accounting)['ledger-accounts']['post']>[0]
            options: Parameters<(typeof client.accounting)['ledger-accounts']['post']>[1]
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
  const mutationDefaults = getPostAccountingLedgerAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountingLedgerAccountsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['ledger-accounts']>[0]>,
  options: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/ledger-accounts/{id}', toValue(params), keyArgs] as const
}

export function getAccountingLedgerAccountsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['ledger-accounts']>[0]>,
  options: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountingLedgerAccountsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting['ledger-accounts'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingLedgerAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['ledger-accounts']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingLedgerAccountsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountingLedgerAccountsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting['ledger-accounts'](toValue(params)).get({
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

export function getDeleteAccountingLedgerAccountsIdMutationKey() {
  return ['accounting', '/accounting/ledger-accounts/{id}', 'DELETE'] as const
}

export function getDeleteAccountingLedgerAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['ledger-accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountingLedgerAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting['ledger-accounts'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountingLedgerAccountsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['ledger-accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.accounting)['ledger-accounts']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.accounting)['ledger-accounts']>['delete']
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
  const mutationDefaults = getDeleteAccountingLedgerAccountsIdMutationOptions<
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

export function getPatchAccountingLedgerAccountsIdMutationKey() {
  return ['accounting', '/accounting/ledger-accounts/{id}', 'PATCH'] as const
}

export function getPatchAccountingLedgerAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['ledger-accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountingLedgerAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting['ledger-accounts'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountingLedgerAccountsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['ledger-accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['patch']>[0]
            options: Parameters<
              ReturnType<(typeof client.accounting)['ledger-accounts']>['patch']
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
  const mutationDefaults = getPatchAccountingLedgerAccountsIdMutationOptions<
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

export function getAccountingPaymentsQueryKey(
  options: Parameters<typeof client.accounting.payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/payments', keyArgs] as const
}

export function getAccountingPaymentsQueryOptions(
  options: Parameters<typeof client.accounting.payments.get>[0],
) {
  return {
    queryKey: getAccountingPaymentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting.payments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingPayments<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.payments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounting.payments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.accounting.payments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.accounting.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountingPaymentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting.payments.get({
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

export function getPostAccountingPaymentsMutationKey() {
  return ['accounting', '/accounting/payments', 'POST'] as const
}

export function getPostAccountingPaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounting.payments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounting.payments.post>[0]
      options: Parameters<typeof client.accounting.payments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounting.payments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.accounting.payments.post>[0]
            options: Parameters<typeof client.accounting.payments.post>[1]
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
  const mutationDefaults = getPostAccountingPaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountingPaymentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.payments>[0]>,
  options: Parameters<ReturnType<typeof client.accounting.payments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/payments/{id}', toValue(params), keyArgs] as const
}

export function getAccountingPaymentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.payments>[0]>,
  options: Parameters<ReturnType<typeof client.accounting.payments>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountingPaymentsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting
        .payments(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingPaymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.payments>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingPaymentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounting.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountingPaymentsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting
          .payments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAccountingPaymentsIdMutationKey() {
  return ['accounting', '/accounting/payments/{id}', 'DELETE'] as const
}

export function getDeleteAccountingPaymentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounting.payments>['delete']>[0]
      options: Parameters<ReturnType<typeof client.accounting.payments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountingPaymentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting
        .payments(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountingPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.accounting.payments>['delete']>[0]
            options: Parameters<ReturnType<typeof client.accounting.payments>['delete']>[1]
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
  const mutationDefaults = getDeleteAccountingPaymentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAccountingPaymentsIdMutationKey() {
  return ['accounting', '/accounting/payments/{id}', 'PATCH'] as const
}

export function getPatchAccountingPaymentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounting.payments>['patch']>[0]
      options: Parameters<ReturnType<typeof client.accounting.payments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountingPaymentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.payments(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountingPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounting.payments>['patch']>[0]
            options: Parameters<ReturnType<typeof client.accounting.payments>['patch']>[1]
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
  const mutationDefaults = getPatchAccountingPaymentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getAccountingProfitAndLossQueryKey(
  options: Parameters<(typeof client.accounting)['profit-and-loss']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/profit-and-loss', keyArgs] as const
}

export function getAccountingProfitAndLossQueryOptions(
  options: Parameters<(typeof client.accounting)['profit-and-loss']['get']>[0],
) {
  return {
    queryKey: getAccountingProfitAndLossQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting['profit-and-loss'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingProfitAndLoss<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['profit-and-loss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['profit-and-loss']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['profit-and-loss']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['profit-and-loss']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingProfitAndLossQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.accounting)['profit-and-loss']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountingProfitAndLossQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting['profit-and-loss'].get({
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

export function getAccountingSuppliersQueryKey(
  options: Parameters<typeof client.accounting.suppliers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/suppliers', keyArgs] as const
}

export function getAccountingSuppliersQueryOptions(
  options: Parameters<typeof client.accounting.suppliers.get>[0],
) {
  return {
    queryKey: getAccountingSuppliersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting.suppliers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingSuppliers<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.suppliers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.suppliers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounting.suppliers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.accounting.suppliers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingSuppliersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.accounting.suppliers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountingSuppliersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting.suppliers.get({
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

export function getPostAccountingSuppliersMutationKey() {
  return ['accounting', '/accounting/suppliers', 'POST'] as const
}

export function getPostAccountingSuppliersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.suppliers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounting.suppliers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounting.suppliers.post>[0]
      options: Parameters<typeof client.accounting.suppliers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingSuppliersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting.suppliers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingSuppliers<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.suppliers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounting.suppliers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.accounting.suppliers.post>[0]
            options: Parameters<typeof client.accounting.suppliers.post>[1]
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
  const mutationDefaults = getPostAccountingSuppliersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountingSuppliersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.suppliers>[0]>,
  options: Parameters<ReturnType<typeof client.accounting.suppliers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/suppliers/{id}', toValue(params), keyArgs] as const
}

export function getAccountingSuppliersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.suppliers>[0]>,
  options: Parameters<ReturnType<typeof client.accounting.suppliers>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountingSuppliersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting
        .suppliers(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingSuppliersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.suppliers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingSuppliersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounting.suppliers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountingSuppliersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting
          .suppliers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAccountingSuppliersIdMutationKey() {
  return ['accounting', '/accounting/suppliers/{id}', 'DELETE'] as const
}

export function getDeleteAccountingSuppliersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.suppliers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounting.suppliers>['delete']>[0]
      options: Parameters<ReturnType<typeof client.accounting.suppliers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountingSuppliersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting
        .suppliers(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountingSuppliersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.suppliers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.accounting.suppliers>['delete']>[0]
            options: Parameters<ReturnType<typeof client.accounting.suppliers>['delete']>[1]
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
  const mutationDefaults = getDeleteAccountingSuppliersIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAccountingSuppliersIdMutationKey() {
  return ['accounting', '/accounting/suppliers/{id}', 'PATCH'] as const
}

export function getPatchAccountingSuppliersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounting.suppliers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounting.suppliers>['patch']>[0]
      options: Parameters<ReturnType<typeof client.accounting.suppliers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountingSuppliersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting
        .suppliers(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountingSuppliersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounting.suppliers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounting.suppliers>['patch']>[0]
            options: Parameters<ReturnType<typeof client.accounting.suppliers>['patch']>[1]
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
  const mutationDefaults = getPatchAccountingSuppliersIdMutationOptions<TError, TOnMutateResult>(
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

export function getAccountingTaxRatesQueryKey(
  options: Parameters<(typeof client.accounting)['tax-rates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/tax-rates', keyArgs] as const
}

export function getAccountingTaxRatesQueryOptions(
  options: Parameters<(typeof client.accounting)['tax-rates']['get']>[0],
) {
  return {
    queryKey: getAccountingTaxRatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting['tax-rates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingTaxRates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['tax-rates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['tax-rates']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['tax-rates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['tax-rates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingTaxRatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.accounting)['tax-rates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountingTaxRatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting['tax-rates'].get({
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

export function getPostAccountingTaxRatesMutationKey() {
  return ['accounting', '/accounting/tax-rates', 'POST'] as const
}

export function getPostAccountingTaxRatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['tax-rates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['tax-rates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.accounting)['tax-rates']['post']>[0]
      options: Parameters<(typeof client.accounting)['tax-rates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountingTaxRatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting['tax-rates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountingTaxRates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['tax-rates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['tax-rates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.accounting)['tax-rates']['post']>[0]
            options: Parameters<(typeof client.accounting)['tax-rates']['post']>[1]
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
  const mutationDefaults = getPostAccountingTaxRatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountingTaxRatesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['tax-rates']>[0]>,
  options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/tax-rates/{id}', toValue(params), keyArgs] as const
}

export function getAccountingTaxRatesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['tax-rates']>[0]>,
  options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountingTaxRatesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounting['tax-rates'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountingTaxRatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['tax-rates']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountingTaxRatesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountingTaxRatesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounting['tax-rates'](toValue(params)).get({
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

export function getDeleteAccountingTaxRatesIdMutationKey() {
  return ['accounting', '/accounting/tax-rates/{id}', 'DELETE'] as const
}

export function getDeleteAccountingTaxRatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['tax-rates']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountingTaxRatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting['tax-rates'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountingTaxRatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['tax-rates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['delete']>[1]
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
  const mutationDefaults = getDeleteAccountingTaxRatesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAccountingTaxRatesIdMutationKey() {
  return ['accounting', '/accounting/tax-rates/{id}', 'PATCH'] as const
}

export function getPatchAccountingTaxRatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['tax-rates']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountingTaxRatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounting['tax-rates'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountingTaxRatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.accounting)['tax-rates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['patch']>[0]
            options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['patch']>[1]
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
  const mutationDefaults = getPatchAccountingTaxRatesIdMutationOptions<TError, TOnMutateResult>(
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
