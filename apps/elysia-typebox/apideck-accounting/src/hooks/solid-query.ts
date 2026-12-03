import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getAccountingBalanceSheetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['balance-sheet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['balance-sheet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.accounting)['balance-sheet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['balance-sheet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingBalanceSheetQueryKey>
  >({
    queryKey: getAccountingBalanceSheetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting['balance-sheet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingBalanceSheet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['balance-sheet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['balance-sheet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['balance-sheet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingBalanceSheetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.accounting)['balance-sheet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountingBalanceSheetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAccountingBillsQueryKey(
  options: Parameters<typeof client.accounting.bills.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/bills', keyArgs] as const
}

export function getAccountingBillsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accounting.bills.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.bills.get>>['error'], null>,
>(options: Parameters<typeof client.accounting.bills.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounting.bills.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingBillsQueryKey>
  >({
    queryKey: getAccountingBillsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting.bills.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingBills<
  TData = Extract<Awaited<ReturnType<typeof client.accounting.bills.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.bills.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.accounting.bills.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingBillsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.accounting.bills.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountingBillsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccountingBills<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.bills.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountingBillsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingBillsIdQueryKey(
  params: Parameters<typeof client.accounting.bills>[0],
  options: Parameters<ReturnType<typeof client.accounting.bills>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/bills/{id}', params, keyArgs] as const
}

export function getAccountingBillsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.bills>[0],
  options: Parameters<ReturnType<typeof client.accounting.bills>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingBillsIdQueryKey>
  >({
    queryKey: getAccountingBillsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting
        .bills(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingBillsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounting.bills>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingBillsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounting.bills>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountingBillsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.accounting.bills>[0]) {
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
      const { data, error } = await client.accounting.bills(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountingBillsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounting.bills>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountingBillsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.accounting.bills>[0]) {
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
      const { data, error } = await client.accounting.bills(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAccountingBillsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounting.bills>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountingBillsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingCompanyInfoQueryKey(
  options: Parameters<(typeof client.accounting)['company-info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/company-info', keyArgs] as const
}

export function getAccountingCompanyInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['company-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['company-info']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.accounting)['company-info']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['company-info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingCompanyInfoQueryKey>
  >({
    queryKey: getAccountingCompanyInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting['company-info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingCompanyInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['company-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['company-info']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['company-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingCompanyInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.accounting)['company-info']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountingCompanyInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAccountingCreditNotesQueryKey(
  options: Parameters<(typeof client.accounting)['credit-notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/credit-notes', keyArgs] as const
}

export function getAccountingCreditNotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['credit-notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['credit-notes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.accounting)['credit-notes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['credit-notes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingCreditNotesQueryKey>
  >({
    queryKey: getAccountingCreditNotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting['credit-notes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingCreditNotes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['credit-notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['credit-notes']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['credit-notes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingCreditNotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.accounting)['credit-notes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountingCreditNotesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccountingCreditNotes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['credit-notes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountingCreditNotesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingCreditNotesIdQueryKey(
  params: Parameters<(typeof client.accounting)['credit-notes']>[0],
  options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/credit-notes/{id}', params, keyArgs] as const
}

export function getAccountingCreditNotesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['credit-notes']>[0],
  options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingCreditNotesIdQueryKey>
  >({
    queryKey: getAccountingCreditNotesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting['credit-notes'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingCreditNotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.accounting)['credit-notes']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingCreditNotesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountingCreditNotesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.accounting)['credit-notes']>[0]) {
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
      const { data, error } = await client.accounting['credit-notes'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountingCreditNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.accounting)['credit-notes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountingCreditNotesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.accounting)['credit-notes']>[0]) {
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
      const { data, error } = await client.accounting['credit-notes'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAccountingCreditNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.accounting)['credit-notes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountingCreditNotesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingCustomersQueryKey(
  options: Parameters<typeof client.accounting.customers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/customers', keyArgs] as const
}

export function getAccountingCustomersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.customers.get>>['error'], null>,
>(options: Parameters<typeof client.accounting.customers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounting.customers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingCustomersQueryKey>
  >({
    queryKey: getAccountingCustomersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting.customers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingCustomers<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.customers.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounting.customers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingCustomersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.accounting.customers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountingCustomersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccountingCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountingCustomersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingCustomersIdQueryKey(
  params: Parameters<typeof client.accounting.customers>[0],
  options: Parameters<ReturnType<typeof client.accounting.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/customers/{id}', params, keyArgs] as const
}

export function getAccountingCustomersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers>[0],
  options: Parameters<ReturnType<typeof client.accounting.customers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingCustomersIdQueryKey>
  >({
    queryKey: getAccountingCustomersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting
        .customers(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingCustomersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounting.customers>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingCustomersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounting.customers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountingCustomersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.accounting.customers>[0]) {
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
      const { data, error } = await client.accounting.customers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountingCustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounting.customers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountingCustomersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.accounting.customers>[0]) {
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
      const { data, error } = await client.accounting.customers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAccountingCustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounting.customers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountingCustomersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingInvoiceItemsQueryKey(
  options: Parameters<(typeof client.accounting)['invoice-items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/invoice-items', keyArgs] as const
}

export function getAccountingInvoiceItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['invoice-items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['invoice-items']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.accounting)['invoice-items']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['invoice-items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingInvoiceItemsQueryKey>
  >({
    queryKey: getAccountingInvoiceItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting['invoice-items'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingInvoiceItems<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['invoice-items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['invoice-items']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['invoice-items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingInvoiceItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.accounting)['invoice-items']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountingInvoiceItemsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccountingInvoiceItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['invoice-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountingInvoiceItemsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingInvoiceItemsIdQueryKey(
  params: Parameters<(typeof client.accounting)['invoice-items']>[0],
  options: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/invoice-items/{id}', params, keyArgs] as const
}

export function getAccountingInvoiceItemsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['invoice-items']>[0],
  options: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingInvoiceItemsIdQueryKey>
  >({
    queryKey: getAccountingInvoiceItemsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting['invoice-items'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingInvoiceItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.accounting)['invoice-items']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingInvoiceItemsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountingInvoiceItemsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.accounting)['invoice-items']>[0]) {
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
      const { data, error } = await client.accounting['invoice-items'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountingInvoiceItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.accounting)['invoice-items']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountingInvoiceItemsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.accounting)['invoice-items']>[0]) {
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
      const { data, error } = await client.accounting['invoice-items'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAccountingInvoiceItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.accounting)['invoice-items']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountingInvoiceItemsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingInvoicesQueryKey(
  options: Parameters<typeof client.accounting.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/invoices', keyArgs] as const
}

export function getAccountingInvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.invoices.get>>['error'], null>,
>(options: Parameters<typeof client.accounting.invoices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounting.invoices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingInvoicesQueryKey>
  >({
    queryKey: getAccountingInvoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting.invoices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingInvoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.invoices.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounting.invoices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingInvoicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.accounting.invoices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountingInvoicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccountingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountingInvoicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingInvoicesIdQueryKey(
  params: Parameters<typeof client.accounting.invoices>[0],
  options: Parameters<ReturnType<typeof client.accounting.invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/invoices/{id}', params, keyArgs] as const
}

export function getAccountingInvoicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.invoices>[0],
  options: Parameters<ReturnType<typeof client.accounting.invoices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingInvoicesIdQueryKey>
  >({
    queryKey: getAccountingInvoicesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting
        .invoices(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingInvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounting.invoices>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingInvoicesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounting.invoices>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountingInvoicesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.accounting.invoices>[0]) {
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
      const { data, error } = await client.accounting.invoices(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountingInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounting.invoices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountingInvoicesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.accounting.invoices>[0]) {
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
      const { data, error } = await client.accounting.invoices(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAccountingInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounting.invoices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountingInvoicesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingJournalEntriesQueryKey(
  options: Parameters<(typeof client.accounting)['journal-entries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/journal-entries', keyArgs] as const
}

export function getAccountingJournalEntriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['journal-entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['journal-entries']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.accounting)['journal-entries']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['journal-entries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingJournalEntriesQueryKey>
  >({
    queryKey: getAccountingJournalEntriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting['journal-entries'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingJournalEntries<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['journal-entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['journal-entries']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['journal-entries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingJournalEntriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.accounting)['journal-entries']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountingJournalEntriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccountingJournalEntries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['journal-entries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountingJournalEntriesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingJournalEntriesIdQueryKey(
  params: Parameters<(typeof client.accounting)['journal-entries']>[0],
  options: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/journal-entries/{id}', params, keyArgs] as const
}

export function getAccountingJournalEntriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['journal-entries']>[0],
  options: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingJournalEntriesIdQueryKey>
  >({
    queryKey: getAccountingJournalEntriesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting['journal-entries'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingJournalEntriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.accounting)['journal-entries']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingJournalEntriesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountingJournalEntriesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.accounting)['journal-entries']>[0]) {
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
      const { data, error } = await client.accounting['journal-entries'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountingJournalEntriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.accounting)['journal-entries']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountingJournalEntriesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.accounting)['journal-entries']>[0]) {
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
      const { data, error } = await client.accounting['journal-entries'](params).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPatchAccountingJournalEntriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.accounting)['journal-entries']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountingJournalEntriesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingLedgerAccountsQueryKey(
  options: Parameters<(typeof client.accounting)['ledger-accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/ledger-accounts', keyArgs] as const
}

export function getAccountingLedgerAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.accounting)['ledger-accounts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingLedgerAccountsQueryKey>
  >({
    queryKey: getAccountingLedgerAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting['ledger-accounts'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingLedgerAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingLedgerAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.accounting)['ledger-accounts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountingLedgerAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccountingLedgerAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountingLedgerAccountsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingLedgerAccountsIdQueryKey(
  params: Parameters<(typeof client.accounting)['ledger-accounts']>[0],
  options: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/ledger-accounts/{id}', params, keyArgs] as const
}

export function getAccountingLedgerAccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['ledger-accounts']>[0],
  options: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingLedgerAccountsIdQueryKey>
  >({
    queryKey: getAccountingLedgerAccountsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting['ledger-accounts'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingLedgerAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.accounting)['ledger-accounts']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingLedgerAccountsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountingLedgerAccountsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.accounting)['ledger-accounts']>[0]) {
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
      const { data, error } = await client.accounting['ledger-accounts'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountingLedgerAccountsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.accounting)['ledger-accounts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountingLedgerAccountsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.accounting)['ledger-accounts']>[0]) {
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
      const { data, error } = await client.accounting['ledger-accounts'](params).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPatchAccountingLedgerAccountsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.accounting)['ledger-accounts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountingLedgerAccountsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingPaymentsQueryKey(
  options: Parameters<typeof client.accounting.payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/payments', keyArgs] as const
}

export function getAccountingPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.payments.get>>['error'], null>,
>(options: Parameters<typeof client.accounting.payments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounting.payments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingPaymentsQueryKey>
  >({
    queryKey: getAccountingPaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting.payments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingPayments<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.payments.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounting.payments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingPaymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.accounting.payments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountingPaymentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccountingPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountingPaymentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingPaymentsIdQueryKey(
  params: Parameters<typeof client.accounting.payments>[0],
  options: Parameters<ReturnType<typeof client.accounting.payments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/payments/{id}', params, keyArgs] as const
}

export function getAccountingPaymentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.payments>[0],
  options: Parameters<ReturnType<typeof client.accounting.payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingPaymentsIdQueryKey>
  >({
    queryKey: getAccountingPaymentsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting
        .payments(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingPaymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounting.payments>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingPaymentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounting.payments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountingPaymentsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.accounting.payments>[0]) {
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
      const { data, error } = await client.accounting.payments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountingPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounting.payments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountingPaymentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.accounting.payments>[0]) {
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
      const { data, error } = await client.accounting.payments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAccountingPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounting.payments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountingPaymentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingProfitAndLossQueryKey(
  options: Parameters<(typeof client.accounting)['profit-and-loss']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/profit-and-loss', keyArgs] as const
}

export function getAccountingProfitAndLossQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['profit-and-loss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['profit-and-loss']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.accounting)['profit-and-loss']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['profit-and-loss']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingProfitAndLossQueryKey>
  >({
    queryKey: getAccountingProfitAndLossQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting['profit-and-loss'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingProfitAndLoss<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['profit-and-loss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['profit-and-loss']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['profit-and-loss']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingProfitAndLossQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.accounting)['profit-and-loss']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountingProfitAndLossQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAccountingSuppliersQueryKey(
  options: Parameters<typeof client.accounting.suppliers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/suppliers', keyArgs] as const
}

export function getAccountingSuppliersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.suppliers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.suppliers.get>>['error'], null>,
>(options: Parameters<typeof client.accounting.suppliers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounting.suppliers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingSuppliersQueryKey>
  >({
    queryKey: getAccountingSuppliersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting.suppliers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingSuppliers<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounting.suppliers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.suppliers.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounting.suppliers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingSuppliersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.accounting.suppliers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountingSuppliersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccountingSuppliers<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.suppliers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountingSuppliersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingSuppliersIdQueryKey(
  params: Parameters<typeof client.accounting.suppliers>[0],
  options: Parameters<ReturnType<typeof client.accounting.suppliers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/suppliers/{id}', params, keyArgs] as const
}

export function getAccountingSuppliersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.suppliers>[0],
  options: Parameters<ReturnType<typeof client.accounting.suppliers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingSuppliersIdQueryKey>
  >({
    queryKey: getAccountingSuppliersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting
        .suppliers(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingSuppliersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounting.suppliers>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingSuppliersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounting.suppliers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountingSuppliersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.accounting.suppliers>[0]) {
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
      const { data, error } = await client.accounting.suppliers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountingSuppliersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounting.suppliers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountingSuppliersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.accounting.suppliers>[0]) {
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
      const { data, error } = await client.accounting.suppliers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAccountingSuppliersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounting.suppliers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountingSuppliersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingTaxRatesQueryKey(
  options: Parameters<(typeof client.accounting)['tax-rates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/tax-rates', keyArgs] as const
}

export function getAccountingTaxRatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['tax-rates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['tax-rates']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.accounting)['tax-rates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['tax-rates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingTaxRatesQueryKey>
  >({
    queryKey: getAccountingTaxRatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting['tax-rates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingTaxRates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.accounting)['tax-rates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['tax-rates']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.accounting)['tax-rates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingTaxRatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.accounting)['tax-rates']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountingTaxRatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccountingTaxRates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['tax-rates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountingTaxRatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountingTaxRatesIdQueryKey(
  params: Parameters<(typeof client.accounting)['tax-rates']>[0],
  options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/tax-rates/{id}', params, keyArgs] as const
}

export function getAccountingTaxRatesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['tax-rates']>[0],
  options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingTaxRatesIdQueryKey>
  >({
    queryKey: getAccountingTaxRatesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting['tax-rates'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountingTaxRatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.accounting)['tax-rates']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingTaxRatesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountingTaxRatesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.accounting)['tax-rates']>[0]) {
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
      const { data, error } = await client.accounting['tax-rates'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountingTaxRatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.accounting)['tax-rates']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountingTaxRatesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.accounting)['tax-rates']>[0]) {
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
      const { data, error } = await client.accounting['tax-rates'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAccountingTaxRatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.accounting)['tax-rates']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountingTaxRatesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
