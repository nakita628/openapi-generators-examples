import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiCreditcontrolAccountsQueryKey() {
  return ['api', '/api/creditcontrol/accounts'] as const
}

export function getApiCreditcontrolAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.creditcontrol.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.accounts.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.creditcontrol.accounts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.creditcontrol.accounts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCreditcontrolAccountsQueryKey>
  >({
    queryKey: getApiCreditcontrolAccountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.creditcontrol.accounts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCreditcontrolAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.creditcontrol.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.accounts.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.creditcontrol.accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCreditcontrolAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.creditcontrol.accounts.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiCreditcontrolAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiCreditcontrolAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.accounts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCreditcontrolAccountsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.creditcontrol.accounts>[0]) {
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
      const { data, error } = await client.api.creditcontrol.accounts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCreditcontrolAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCreditcontrolAccountsAccountIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiCreditcontrolAccountsCreditAccountIdQueryKey(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
) {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}', params] as const
}

export function getApiCreditcontrolAccountsCreditAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCreditcontrolAccountsCreditAccountIdQueryKey>
  >({
    queryKey: getApiCreditcontrolAccountsCreditAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCreditcontrolAccountsCreditAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCreditcontrolAccountsCreditAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCreditcontrolAccountsCreditAccountIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.creditcontrol.accounts>[0]) {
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
      const { data, error } = await client.api.creditcontrol.accounts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCreditcontrolAccountsCreditAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCreditcontrolAccountsCreditAccountIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.creditcontrol.accounts>[0]) {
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
      const { data, error } = await client.api.creditcontrol.accounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiCreditcontrolAccountsCreditAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCreditcontrolAccountsCreditAccountIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.creditcontrol.accounts>[0]) {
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
        .accounts(params)
        .creditlimit.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCreditcontrolAccountsCreditAccountIdCreditlimit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['creditlimit']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutApiCreditcontrolAccountsCreditAccountIdCreditlimitMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.creditcontrol.accounts>[0]) {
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
        .accounts(params)
        .holders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCreditcontrolAccountsCreditAccountIdHolders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCreditcontrolAccountsCreditAccountIdHoldersMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>[0],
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
        .accounts(params)
        .holders(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiCreditcontrolAccountsCreditAccountIdHoldersHolderId<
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
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiCreditcontrolAccountsCreditAccountIdHoldersHolderIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiCreditcontrolAccountsCreditAccountIdInvoicesQueryKey(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
) {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}/invoices', params] as const
}

export function getApiCreditcontrolAccountsCreditAccountIdInvoicesQueryOptions<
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
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCreditcontrolAccountsCreditAccountIdInvoicesQueryKey>
  >({
    queryKey: getApiCreditcontrolAccountsCreditAccountIdInvoicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(params)
        .invoices.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCreditcontrolAccountsCreditAccountIdInvoices<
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
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCreditcontrolAccountsCreditAccountIdInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCreditcontrolAccountsCreditAccountIdInvoicesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdQueryKey(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0],
) {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}',
    params,
    params2,
  ] as const
}

export function getApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdQueryOptions<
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
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdQueryKey>
  >({
    queryKey: getApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(params)
        .invoices(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceId<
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
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0],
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
        .accounts(params)
        .invoices(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceId<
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
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0],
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
        .accounts(params)
        .invoices(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceId<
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
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0],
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
        .accounts(params)
        .invoices(params2)
        .payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPayments<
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
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPaymentsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0],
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
        .accounts(params)
        .invoices(params2)
        .postponement.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPostponement<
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
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPostponementMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiCreditcontrolAccountsCreditAccountIdStatementsQueryKey(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
) {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}/statements', params] as const
}

export function getApiCreditcontrolAccountsCreditAccountIdStatementsQueryOptions<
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
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['statements']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCreditcontrolAccountsCreditAccountIdStatementsQueryKey>
  >({
    queryKey: getApiCreditcontrolAccountsCreditAccountIdStatementsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.creditcontrol
        .accounts(params)
        .statements.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCreditcontrolAccountsCreditAccountIdStatements<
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
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCreditcontrolAccountsCreditAccountIdStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.creditcontrol.accounts>['statements']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCreditcontrolAccountsCreditAccountIdStatementsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>[0],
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
        .accounts(params)
        .statements(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCreditcontrolAccountsCreditAccountIdStatementsStatementId<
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
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutApiCreditcontrolAccountsCreditAccountIdStatementsStatementIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.creditcontrol.accounts>[0]) {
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
        .accounts(params)
        .tolerance.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCreditcontrolAccountsCreditAccountIdTolerance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['tolerance']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCreditcontrolAccountsCreditAccountIdToleranceMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.creditcontrol.accounts>[0]) {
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
        .accounts(params)
        .transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCreditcontrolAccountsCreditAccountIdTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiCreditcontrolAccountsCreditAccountIdTransactionMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>[0],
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
        .accounts(params)
        .transactions(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionId<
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
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
            ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>[0],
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
        .accounts(params)
        .transactions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionId<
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
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>[0],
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
        .accounts(params)
        .transactions(params2)
        .refunds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdRefunds<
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
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdRefundsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>[0],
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
        .accounts(params)
        .transactions(params2)
        .settlement.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdSettlement<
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
  params: () => Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdSettlementMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiCreditcontrolInvoicesQueryKey(
  options: Parameters<typeof client.api.creditcontrol.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/creditcontrol/invoices', keyArgs] as const
}

export function getApiCreditcontrolInvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.creditcontrol.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.invoices.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.creditcontrol.invoices.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.creditcontrol.invoices.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCreditcontrolInvoicesQueryKey>
  >({
    queryKey: getApiCreditcontrolInvoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.creditcontrol.invoices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCreditcontrolInvoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.creditcontrol.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.invoices.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.creditcontrol.invoices.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCreditcontrolInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.creditcontrol.invoices.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiCreditcontrolInvoicesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiCreditcontrolStoreconfigQueryKey() {
  return ['api', '/api/creditcontrol/storeconfig'] as const
}

export function getApiCreditcontrolStoreconfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.creditcontrol.storeconfig.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCreditcontrolStoreconfigQueryKey>
  >({
    queryKey: getApiCreditcontrolStoreconfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.creditcontrol.storeconfig.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCreditcontrolStoreconfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCreditcontrolStoreconfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.creditcontrol.storeconfig.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiCreditcontrolStoreconfigQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPutApiCreditcontrolStoreconfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCreditcontrolStoreconfigMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
