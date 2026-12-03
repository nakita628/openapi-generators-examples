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

export function getBankAccountsQueryOptions(
  options?: Parameters<(typeof client)['bank-accounts']['get']>[0],
) {
  return {
    queryKey: getBankAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['bank-accounts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBankAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['bank-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['bank-accounts']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['bank-accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['bank-accounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBankAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['bank-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBankAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['bank-accounts'].get({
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

export function usePostBankAccounts<
  TError = Exclude<Awaited<ReturnType<(typeof client)['bank-accounts']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBankAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBankAccountsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['bank-accounts']>[0]>,
) {
  return ['bank-accounts', '/bank-accounts/{id}', toValue(params)] as const
}

export function getBankAccountsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['bank-accounts']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['bank-accounts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBankAccountsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['bank-accounts'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBankAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['bank-accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBankAccountsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['bank-accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBankAccountsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['bank-accounts'](toValue(params)).get({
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

export function getPutBankAccountsIdMutationKey() {
  return ['bank-accounts', '/bank-accounts/{id}', 'PUT'] as const
}

export function getPutBankAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['bank-accounts']>[0]>) {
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
      const { data, error } = await client['bank-accounts'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBankAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['bank-accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBankAccountsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['bank-accounts']>[0]>) {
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
      const { data, error } = await client['bank-accounts'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBankAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['bank-accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBankAccountsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCurrenciesQueryKey(options: Parameters<typeof client.currencies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['currencies', '/currencies', keyArgs] as const
}

export function getCurrenciesQueryOptions(options: Parameters<typeof client.currencies.get>[0]) {
  return {
    queryKey: getCurrenciesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.currencies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCurrencies<
  TData = Extract<Awaited<ReturnType<typeof client.currencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.currencies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.currencies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.currencies.get>>, { error: null }>['data'],
          ReturnType<typeof getCurrenciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.currencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCurrenciesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.currencies.get({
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

export function getDocumentBlocksQueryKey(
  options?: Parameters<(typeof client)['document-blocks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['document-blocks', '/document-blocks', keyArgs] as const
}

export function getDocumentBlocksQueryOptions(
  options?: Parameters<(typeof client)['document-blocks']['get']>[0],
) {
  return {
    queryKey: getDocumentBlocksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['document-blocks'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentBlocks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['document-blocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['document-blocks']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['document-blocks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['document-blocks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentBlocksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['document-blocks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDocumentBlocksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['document-blocks'].get({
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

export function getDocumentsQueryKey(options?: Parameters<typeof client.documents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents', keyArgs] as const
}

export function getDocumentsQueryOptions(options?: Parameters<typeof client.documents.get>[0]) {
  return {
    queryKey: getDocumentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
          ReturnType<typeof getDocumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDocumentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.documents.get({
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

export function usePostDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.documents.post>[0]
            options?: Parameters<typeof client.documents.post>[1]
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
  const mutationDefaults = getPostDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDocumentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
) {
  return ['documents', '/documents/{id}', toValue(params)] as const
}

export function getDocumentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocumentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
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
      const { data, error } = await client.documents(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDocumentsIdCancelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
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
        .documents(toValue(params))
        ['create-from-proforma'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsIdCreateFromProforma<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.documents>['create-from-proforma']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDocumentsIdCreateFromProformaMutationOptions<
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

export function getDocumentsIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
) {
  return ['documents', '/documents/{id}/download', toValue(params)] as const
}

export function getDocumentsIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsIdDownloadQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsIdDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocumentsIdDownloadQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocumentsIdOnlineSzamlaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
) {
  return ['documents', '/documents/{id}/online-szamla', toValue(params)] as const
}

export function getDocumentsIdOnlineSzamlaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['online-szamla']['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsIdOnlineSzamlaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        ['online-szamla'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsIdOnlineSzamla<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['online-szamla']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['online-szamla']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['online-szamla']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['online-szamla']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsIdOnlineSzamlaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['online-szamla']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocumentsIdOnlineSzamlaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          ['online-szamla'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocumentsIdPaymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
) {
  return ['documents', '/documents/{id}/payments', toValue(params)] as const
}

export function getDocumentsIdPaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['payments']['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsIdPaymentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsIdPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocumentsIdPaymentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          .payments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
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
      const { data, error } = await client.documents(toValue(params)).payments.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDocumentsIdPayments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDocumentsIdPaymentsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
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
      const { data, error } = await client.documents(toValue(params)).payments.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDocumentsIdPayments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['payments']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDocumentsIdPaymentsMutationOptions<TError, TOnMutateResult>(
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

export function getDocumentsIdPublicUrlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
) {
  return ['documents', '/documents/{id}/public-url', toValue(params)] as const
}

export function getDocumentsIdPublicUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['public-url']['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsIdPublicUrlQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        ['public-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsIdPublicUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['public-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['public-url']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['public-url']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['public-url']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsIdPublicUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['public-url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocumentsIdPublicUrlQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          ['public-url'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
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
      const { data, error } = await client.documents(toValue(params)).send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsIdSend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDocumentsIdSendMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationQueryKey() {
  return ['organization', '/organization'] as const
}

export function getOrganizationQueryOptions(
  options?: Parameters<typeof client.organization.get>[0],
) {
  return {
    queryKey: getOrganizationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.organization.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrganization<
  TData = Extract<Awaited<ReturnType<typeof client.organization.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.organization.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.organization.get>>, { error: null }>['data'],
          ReturnType<typeof getOrganizationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrganizationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.organization.get({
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

export function getPartnersQueryKey(options?: Parameters<typeof client.partners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['partners', '/partners', keyArgs] as const
}

export function getPartnersQueryOptions(options?: Parameters<typeof client.partners.get>[0]) {
  return {
    queryKey: getPartnersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.partners.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePartners<
  TData = Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.partners.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
          ReturnType<typeof getPartnersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.partners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPartnersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.partners.get({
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

export function usePostPartners<
  TError = Exclude<Awaited<ReturnType<typeof client.partners.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.partners.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.partners.post>[0]
            options?: Parameters<typeof client.partners.post>[1]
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
  const mutationDefaults = getPostPartnersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPartnersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.partners>[0]>,
) {
  return ['partners', '/partners/{id}', toValue(params)] as const
}

export function getPartnersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.partners>[0]>,
  options?: Parameters<ReturnType<typeof client.partners>['get']>[0],
) {
  return {
    queryKey: computed(() => getPartnersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .partners(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePartnersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.partners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.partners>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.partners>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.partners>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.partners>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPartnersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.partners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPartnersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .partners(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPartnersIdMutationKey() {
  return ['partners', '/partners/{id}', 'PUT'] as const
}

export function getPutPartnersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.partners>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.partners>[0]>) {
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
      const { data, error } = await client.partners(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPartnersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.partners>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.partners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPartnersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.partners>[0]>) {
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
      const { data, error } = await client.partners(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePartnersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.partners>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.partners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePartnersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProductsQueryKey(options?: Parameters<typeof client.products.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products', keyArgs] as const
}

export function getProductsQueryOptions(options?: Parameters<typeof client.products.get>[0]) {
  return {
    queryKey: getProductsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProducts<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
          ReturnType<typeof getProductsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products.get({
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

export function usePostProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.products.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.products.post>[0]
            options?: Parameters<typeof client.products.post>[1]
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
  const mutationDefaults = getPostProductsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProductsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
) {
  return ['products', '/products/{id}', toValue(params)] as const
}

export function getProductsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  options?: Parameters<ReturnType<typeof client.products>['get']>[0],
) {
  return {
    queryKey: computed(() => getProductsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .products(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProductsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .products(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutProductsIdMutationKey() {
  return ['products', '/products/{id}', 'PUT'] as const
}

export function getPutProductsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>) {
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
      const { data, error } = await client.products(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProductsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProductsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>) {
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
      const { data, error } = await client.products(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProductsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUtilsConvertLegacyIdIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.utils)['convert-legacy-id']>[0]>,
) {
  return ['utils', '/utils/convert-legacy-id/{id}', toValue(params)] as const
}

export function getUtilsConvertLegacyIdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.utils)['convert-legacy-id']>[0]>,
  options?: Parameters<ReturnType<(typeof client.utils)['convert-legacy-id']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUtilsConvertLegacyIdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.utils['convert-legacy-id'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUtilsConvertLegacyIdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.utils)['convert-legacy-id']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.utils)['convert-legacy-id']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.utils)['convert-legacy-id']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.utils)['convert-legacy-id']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.utils)['convert-legacy-id']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUtilsConvertLegacyIdIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.utils)['convert-legacy-id']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUtilsConvertLegacyIdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.utils['convert-legacy-id'](toValue(params)).get({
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
