import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getBankAccountsKey() {
  return ['bank-accounts'] as const
}

export function getCurrenciesKey() {
  return ['currencies'] as const
}

export function getDocumentBlocksKey() {
  return ['document-blocks'] as const
}

export function getDocumentsKey() {
  return ['documents'] as const
}

export function getOrganizationKey() {
  return ['organization'] as const
}

export function getPartnersKey() {
  return ['partners'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getUtilsKey() {
  return ['utils'] as const
}

export function getBankAccountsQueryKey(
  options?: Parameters<(typeof client)['bank-accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bank-accounts', '/bank-accounts', keyArgs] as const
}

export function getBankAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['bank-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['bank-accounts']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['bank-accounts']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['bank-accounts']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBankAccountsQueryKey>
  >({
    queryKey: getBankAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['bank-accounts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBankAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['bank-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['bank-accounts']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['bank-accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBankAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['bank-accounts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBankAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostBankAccountsMutationKey() {
  return ['bank-accounts', '/bank-accounts', 'POST'] as const
}

export function getPostBankAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['bank-accounts']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['bank-accounts']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['bank-accounts']['post']>[0]
      options?: Parameters<(typeof client)['bank-accounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['bank-accounts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBankAccounts<
  TError = Exclude<Awaited<ReturnType<(typeof client)['bank-accounts']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['bank-accounts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['bank-accounts']['post']>[0]
            options?: Parameters<(typeof client)['bank-accounts']['post']>[1]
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
    const mutationDefaults = getPostBankAccountsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBankAccountsIdQueryKey(params: Parameters<(typeof client)['bank-accounts']>[0]) {
  return ['bank-accounts', '/bank-accounts/{id}', params] as const
}

export function getBankAccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['bank-accounts']>[0],
  options?: Parameters<ReturnType<(typeof client)['bank-accounts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBankAccountsIdQueryKey>
  >({
    queryKey: getBankAccountsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['bank-accounts'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBankAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['bank-accounts']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBankAccountsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['bank-accounts']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBankAccountsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutBankAccountsIdMutationKey() {
  return ['bank-accounts', '/bank-accounts/{id}', 'PUT'] as const
}

export function getPutBankAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['bank-accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['bank-accounts']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['bank-accounts']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBankAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['bank-accounts'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutBankAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['bank-accounts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['bank-accounts']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['bank-accounts']>['put']>[1]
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
    const mutationDefaults = getPutBankAccountsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteBankAccountsIdMutationKey() {
  return ['bank-accounts', '/bank-accounts/{id}', 'DELETE'] as const
}

export function getDeleteBankAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['bank-accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['bank-accounts']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['bank-accounts']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBankAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['bank-accounts'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBankAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['bank-accounts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['bank-accounts']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['bank-accounts']>['delete']>[1]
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
    const mutationDefaults = getDeleteBankAccountsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCurrenciesQueryKey(options: Parameters<typeof client.currencies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['currencies', '/currencies', keyArgs] as const
}

export function getCurrenciesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.currencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.currencies.get>>['error'], null>,
>(options: Parameters<typeof client.currencies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.currencies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCurrenciesQueryKey>
  >({
    queryKey: getCurrenciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.currencies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCurrencies<
  TData = Extract<Awaited<ReturnType<typeof client.currencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.currencies.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.currencies.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCurrenciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.currencies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCurrenciesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDocumentBlocksQueryKey(
  options?: Parameters<(typeof client)['document-blocks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['document-blocks', '/document-blocks', keyArgs] as const
}

export function getDocumentBlocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['document-blocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['document-blocks']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['document-blocks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['document-blocks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentBlocksQueryKey>
  >({
    queryKey: getDocumentBlocksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['document-blocks'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDocumentBlocks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['document-blocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['document-blocks']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['document-blocks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentBlocksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['document-blocks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDocumentBlocksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDocumentsQueryKey(options?: Parameters<typeof client.documents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents', keyArgs] as const
}

export function getDocumentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(options?: Parameters<typeof client.documents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsQueryKey>
  >({
    queryKey: getDocumentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDocumentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDocumentsMutationKey() {
  return ['documents', '/documents', 'POST'] as const
}

export function getPostDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.documents.post>[0]
      options?: Parameters<typeof client.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.documents.post>[0]
            options?: Parameters<typeof client.documents.post>[1]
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
    const mutationDefaults = getPostDocumentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDocumentsIdQueryKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{id}', params] as const
}

export function getDocumentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsIdQueryKey>
  >({
    queryKey: getDocumentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.documents>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDocumentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostDocumentsIdCancelMutationKey() {
  return ['documents', '/documents/{id}/cancel', 'POST'] as const
}

export function getPostDocumentsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.documents>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.documents>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.documents>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['cancel']['post']>[1]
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
    const mutationDefaults = getPostDocumentsIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsIdCreateFromProformaMutationKey() {
  return ['documents', '/documents/{id}/create-from-proforma', 'POST'] as const
}

export function getPostDocumentsIdCreateFromProformaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.documents>['create-from-proforma']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['create-from-proforma']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.documents>['create-from-proforma']['post']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['create-from-proforma']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsIdCreateFromProformaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .documents(params)
        ['create-from-proforma'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsIdCreateFromProforma<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.documents>['create-from-proforma']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.documents>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.documents>['create-from-proforma']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.documents>['create-from-proforma']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.documents>['create-from-proforma']['post']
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
    const mutationDefaults = getPostDocumentsIdCreateFromProformaMutationOptions<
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

export function getDocumentsIdDownloadQueryKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{id}/download', params] as const
}

export function getDocumentsIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsIdDownloadQueryKey>
  >({
    queryKey: getDocumentsIdDownloadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDocumentsIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.documents>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentsIdDownloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['download']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDocumentsIdDownloadQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDocumentsIdOnlineSzamlaQueryKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{id}/online-szamla', params] as const
}

export function getDocumentsIdOnlineSzamlaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['online-szamla']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['online-szamla']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['online-szamla']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['online-szamla']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsIdOnlineSzamlaQueryKey>
  >({
    queryKey: getDocumentsIdOnlineSzamlaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        ['online-szamla'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDocumentsIdOnlineSzamla<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['online-szamla']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['online-szamla']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.documents>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['online-szamla']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentsIdOnlineSzamlaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['online-szamla']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDocumentsIdOnlineSzamlaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDocumentsIdPaymentsQueryKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{id}/payments', params] as const
}

export function getDocumentsIdPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['payments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsIdPaymentsQueryKey>
  >({
    queryKey: getDocumentsIdPaymentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDocumentsIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.documents>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentsIdPaymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['payments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDocumentsIdPaymentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutDocumentsIdPaymentsMutationKey() {
  return ['documents', '/documents/{id}/payments', 'PUT'] as const
}

export function getPutDocumentsIdPaymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.documents>['payments']['put']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['payments']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDocumentsIdPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(params).payments.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDocumentsIdPayments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.documents>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.documents>['payments']['put']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['payments']['put']>[1]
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
    const mutationDefaults = getPutDocumentsIdPaymentsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDocumentsIdPaymentsMutationKey() {
  return ['documents', '/documents/{id}/payments', 'DELETE'] as const
}

export function getDeleteDocumentsIdPaymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.documents>['payments']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['payments']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDocumentsIdPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(params).payments.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDocumentsIdPayments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.documents>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.documents>['payments']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['payments']['delete']>[1]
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
    const mutationDefaults = getDeleteDocumentsIdPaymentsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDocumentsIdPublicUrlQueryKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{id}/public-url', params] as const
}

export function getDocumentsIdPublicUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['public-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['public-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['public-url']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['public-url']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsIdPublicUrlQueryKey>
  >({
    queryKey: getDocumentsIdPublicUrlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        ['public-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDocumentsIdPublicUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['public-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['public-url']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.documents>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['public-url']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentsIdPublicUrlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['public-url']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDocumentsIdPublicUrlQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostDocumentsIdSendMutationKey() {
  return ['documents', '/documents/{id}/send', 'POST'] as const
}

export function getPostDocumentsIdSendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.documents>['send']['post']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['send']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsIdSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(params).send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsIdSend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.documents>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['send']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.documents>['send']['post']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['send']['post']>[1]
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
    const mutationDefaults = getPostDocumentsIdSendMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationQueryKey() {
  return ['organization', '/organization'] as const
}

export function getOrganizationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.organization.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization.get>>['error'], null>,
>(options?: Parameters<typeof client.organization.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.organization.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationQueryKey>
  >({
    queryKey: getOrganizationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organization.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOrganization<
  TData = Extract<Awaited<ReturnType<typeof client.organization.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.organization.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrganizationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPartnersQueryKey(options?: Parameters<typeof client.partners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['partners', '/partners', keyArgs] as const
}

export function getPartnersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.partners.get>>['error'], null>,
>(options?: Parameters<typeof client.partners.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPartnersQueryKey>
  >({
    queryKey: getPartnersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.partners.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPartners<
  TData = Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.partners.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPartnersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.partners.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPartnersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPartnersMutationKey() {
  return ['partners', '/partners', 'POST'] as const
}

export function getPostPartnersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.partners.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.partners.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.partners.post>[0]
      options?: Parameters<typeof client.partners.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPartnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.partners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPartners<
  TError = Exclude<Awaited<ReturnType<typeof client.partners.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.partners.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.partners.post>[0]
            options?: Parameters<typeof client.partners.post>[1]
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
    const mutationDefaults = getPostPartnersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPartnersIdQueryKey(params: Parameters<typeof client.partners>[0]) {
  return ['partners', '/partners/{id}', params] as const
}

export function getPartnersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.partners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.partners>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.partners>[0],
  options?: Parameters<ReturnType<typeof client.partners>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.partners>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPartnersIdQueryKey>
  >({
    queryKey: getPartnersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .partners(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPartnersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.partners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.partners>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.partners>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.partners>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPartnersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.partners>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPartnersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutPartnersIdMutationKey() {
  return ['partners', '/partners/{id}', 'PUT'] as const
}

export function getPutPartnersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.partners>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.partners>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.partners>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.partners>['put']>[0]
      options?: Parameters<ReturnType<typeof client.partners>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPartnersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.partners(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPartnersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.partners>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.partners>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.partners>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.partners>['put']>[0]
            options?: Parameters<ReturnType<typeof client.partners>['put']>[1]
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
    const mutationDefaults = getPutPartnersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeletePartnersIdMutationKey() {
  return ['partners', '/partners/{id}', 'DELETE'] as const
}

export function getDeletePartnersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.partners>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.partners>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.partners>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.partners>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.partners>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePartnersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.partners(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePartnersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.partners>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.partners>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.partners>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.partners>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.partners>['delete']>[1]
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
    const mutationDefaults = getDeletePartnersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProductsQueryKey(options?: Parameters<typeof client.products.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products', keyArgs] as const
}

export function getProductsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(options?: Parameters<typeof client.products.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductsQueryKey>
  >({
    queryKey: getProductsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProducts<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProductsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostProductsMutationKey() {
  return ['products', '/products', 'POST'] as const
}

export function getPostProductsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.products.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.products.post>[0]
      options?: Parameters<typeof client.products.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.products.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.products.post>[0]
            options?: Parameters<typeof client.products.post>[1]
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
    const mutationDefaults = getPostProductsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProductsIdQueryKey(params: Parameters<typeof client.products>[0]) {
  return ['products', '/products/{id}', params] as const
}

export function getProductsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.products>[0],
  options?: Parameters<ReturnType<typeof client.products>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductsIdQueryKey>
  >({
    queryKey: getProductsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .products(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.products>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProductsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutProductsIdMutationKey() {
  return ['products', '/products/{id}', 'PUT'] as const
}

export function getPutProductsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.products>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.products>['put']>[0]
      options?: Parameters<ReturnType<typeof client.products>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProductsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.products(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProductsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.products>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.products>['put']>[0]
            options?: Parameters<ReturnType<typeof client.products>['put']>[1]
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
    const mutationDefaults = getPutProductsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteProductsIdMutationKey() {
  return ['products', '/products/{id}', 'DELETE'] as const
}

export function getDeleteProductsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.products>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.products>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.products>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProductsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.products(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.products>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.products>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.products>['delete']>[1]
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
    const mutationDefaults = getDeleteProductsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUtilsConvertLegacyIdIdQueryKey(
  params: Parameters<(typeof client.utils)['convert-legacy-id']>[0],
) {
  return ['utils', '/utils/convert-legacy-id/{id}', params] as const
}

export function getUtilsConvertLegacyIdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.utils)['convert-legacy-id']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.utils)['convert-legacy-id']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.utils)['convert-legacy-id']>[0],
  options?: Parameters<ReturnType<(typeof client.utils)['convert-legacy-id']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.utils)['convert-legacy-id']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUtilsConvertLegacyIdIdQueryKey>
  >({
    queryKey: getUtilsConvertLegacyIdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.utils['convert-legacy-id'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUtilsConvertLegacyIdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.utils)['convert-legacy-id']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.utils)['convert-legacy-id']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.utils)['convert-legacy-id']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.utils)['convert-legacy-id']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUtilsConvertLegacyIdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.utils)['convert-legacy-id']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUtilsConvertLegacyIdIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
