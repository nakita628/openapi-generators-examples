import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getCashoutsKey() {
  return ['cashouts'] as const
}

export function getGrantsKey() {
  return ['grants'] as const
}

export function getTransactionsKey() {
  return ['transactions'] as const
}

export function getTransfersKey() {
  return ['transfers'] as const
}

export function getGrantsQueryKey(options?: Parameters<typeof client.grants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['grants', '/grants', keyArgs] as const
}

export function getGrantsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.grants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grants.get>>['error'], null>,
>(options?: Parameters<typeof client.grants.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.grants.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGrantsQueryKey>
  >({
    queryKey: getGrantsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.grants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGrants<
  TData = Extract<Awaited<ReturnType<typeof client.grants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grants.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.grants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGrantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.grants.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGrantsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostGrantsMutationKey() {
  return ['grants', '/grants', 'POST'] as const
}

export function getPostGrantsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.grants.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.grants.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.grants.post>[0]
      options?: Parameters<typeof client.grants.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.grants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGrants<
  TError = Exclude<Awaited<ReturnType<typeof client.grants.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.grants.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.grants.post>[0]
          options?: Parameters<typeof client.grants.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGrantsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGrantsIdQueryKey(params: Parameters<typeof client.grants>[0]) {
  return ['grants', '/grants/{id}', params] as const
}

export function getGrantsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.grants>[0],
  options?: Parameters<ReturnType<typeof client.grants>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGrantsIdQueryKey>
  >({
    queryKey: getGrantsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .grants(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGrantsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.grants>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGrantsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grants>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGrantsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getTransactionsQueryKey(options: Parameters<typeof client.transactions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions', keyArgs] as const
}

export function getTransactionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(options: Parameters<typeof client.transactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsQueryKey>
  >({
    queryKey: getTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transactions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.transactions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTransactionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTransactionsIdQueryKey(params: Parameters<typeof client.transactions>[0]) {
  return ['transactions', '/transactions/{id}', params] as const
}

export function getTransactionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactions>[0],
  options?: Parameters<ReturnType<typeof client.transactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsIdQueryKey>
  >({
    queryKey: getTransactionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .transactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTransactionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.transactions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transactions>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTransactionsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getTransfersQueryKey(options: Parameters<typeof client.transfers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transfers', '/transfers', keyArgs] as const
}

export function getTransfersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.transfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transfers.get>>['error'], null>,
>(options: Parameters<typeof client.transfers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.transfers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTransfersQueryKey>
  >({
    queryKey: getTransfersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transfers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTransfers<
  TData = Extract<Awaited<ReturnType<typeof client.transfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transfers.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transfers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.transfers.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTransfersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostTransfersMutationKey() {
  return ['transfers', '/transfers', 'POST'] as const
}

export function getPostTransfersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transfers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transfers.post>[0]
      options?: Parameters<typeof client.transfers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.transfers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.transfers.post>[0]
          options?: Parameters<typeof client.transfers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTransfersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostTransfersApproveMutationKey() {
  return ['transfers', '/transfers/approve', 'POST'] as const
}

export function getPostTransfersApproveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfers.approve.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transfers.approve.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transfers.approve.post>[0]
      options?: Parameters<typeof client.transfers.approve.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransfersApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfers.approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTransfersApprove<
  TError = Exclude<Awaited<ReturnType<typeof client.transfers.approve.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.transfers.approve.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.transfers.approve.post>[0]
          options?: Parameters<typeof client.transfers.approve.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTransfersApproveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostTransfersCancelMutationKey() {
  return ['transfers', '/transfers/cancel', 'POST'] as const
}

export function getPostTransfersCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transfers.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transfers.cancel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transfers.cancel.post>[0]
      options?: Parameters<typeof client.transfers.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransfersCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfers.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTransfersCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.transfers.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.transfers.cancel.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.transfers.cancel.post>[0]
          options?: Parameters<typeof client.transfers.cancel.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTransfersCancelMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getTransfersIdQueryKey(params: Parameters<typeof client.transfers>[0]) {
  return ['transfers', '/transfers/{id}', params] as const
}

export function getTransfersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.transfers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.transfers>[0],
  options?: Parameters<ReturnType<typeof client.transfers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transfers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransfersIdQueryKey>
  >({
    queryKey: getTransfersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .transfers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTransfersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.transfers>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.transfers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transfers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransfersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transfers>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTransfersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostTransfersTransferIdReturnsMutationKey() {
  return ['transfers', '/transfers/{transferId}/returns', 'POST'] as const
}

export function getPostTransfersTransferIdReturnsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transfers>['returns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transfers>['returns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transfers>['returns']['post']>[0]
      options?: Parameters<ReturnType<typeof client.transfers>['returns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransfersTransferIdReturnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfers(params).returns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTransfersTransferIdReturns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transfers>['returns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.transfers>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transfers>['returns']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.transfers>['returns']['post']>[0]
          options?: Parameters<ReturnType<typeof client.transfers>['returns']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTransfersTransferIdReturnsMutationOptions<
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

export function getPostCashoutsMutationKey() {
  return ['cashouts', '/cashouts', 'POST'] as const
}

export function getPostCashoutsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cashouts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cashouts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cashouts.post>[0]
      options?: Parameters<typeof client.cashouts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCashoutsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cashouts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCashouts<
  TError = Exclude<Awaited<ReturnType<typeof client.cashouts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.cashouts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.cashouts.post>[0]
          options?: Parameters<typeof client.cashouts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCashoutsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
