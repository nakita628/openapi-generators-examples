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

export function getV2Key() {
  return ['v2'] as const
}

export function getV1AccountHoldersQueryKey(
  options?: Parameters<typeof client.v1.account_holders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/account_holders', keyArgs] as const
}

export function getV1AccountHoldersQueryOptions(
  options?: Parameters<typeof client.v1.account_holders.get>[0],
) {
  return {
    queryKey: getV1AccountHoldersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.account_holders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountHolders<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account_holders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account_holders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.account_holders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.account_holders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountHoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.account_holders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AccountHoldersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.account_holders.get({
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

export function getPostV1AccountHoldersMutationKey() {
  return ['v1', '/v1/account_holders', 'POST'] as const
}

export function getPostV1AccountHoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account_holders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.account_holders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.account_holders.post>[0]
      options?: Parameters<typeof client.v1.account_holders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountHoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.account_holders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountHolders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account_holders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.account_holders.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.account_holders.post>[0]
            options?: Parameters<typeof client.v1.account_holders.post>[1]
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
  const mutationDefaults = getPostV1AccountHoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AccountHoldersAccountHolderTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.account_holders>[0]>,
) {
  return ['v1', '/v1/account_holders/{account_holder_token}', toValue(params)] as const
}

export function getV1AccountHoldersAccountHolderTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.account_holders>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.account_holders>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountHoldersAccountHolderTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .account_holders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountHoldersAccountHolderToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.account_holders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountHoldersAccountHolderTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.account_holders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountHoldersAccountHolderTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .account_holders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1AccountHoldersAccountHolderTokenMutationKey() {
  return ['v1', '/v1/account_holders/{account_holder_token}', 'PATCH'] as const
}

export function getPatchV1AccountHoldersAccountHolderTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.account_holders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.account_holders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.account_holders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AccountHoldersAccountHolderTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.account_holders(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AccountHoldersAccountHolderToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.account_holders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.account_holders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.account_holders>['patch']>[1]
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
  const mutationDefaults = getPatchV1AccountHoldersAccountHolderTokenMutationOptions<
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

export function getV1AccountHoldersAccountHolderTokenDocumentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.account_holders>[0]>,
) {
  return ['v1', '/v1/account_holders/{account_holder_token}/documents', toValue(params)] as const
}

export function getV1AccountHoldersAccountHolderTokenDocumentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.account_holders>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.account_holders>['documents']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountHoldersAccountHolderTokenDocumentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .account_holders(toValue(params))
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountHoldersAccountHolderTokenDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.account_holders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountHoldersAccountHolderTokenDocumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.account_holders>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountHoldersAccountHolderTokenDocumentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .account_holders(toValue(params))
          .documents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AccountHoldersAccountHolderTokenDocumentsMutationKey() {
  return ['v1', '/v1/account_holders/{account_holder_token}/documents', 'POST'] as const
}

export function getPostV1AccountHoldersAccountHolderTokenDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.account_holders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.account_holders>['documents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.account_holders>['documents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountHoldersAccountHolderTokenDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .account_holders(toValue(params))
        .documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountHoldersAccountHolderTokenDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.account_holders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.account_holders>['documents']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.account_holders>['documents']['post']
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
  const mutationDefaults = getPostV1AccountHoldersAccountHolderTokenDocumentsMutationOptions<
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

export function getV1AccountHoldersAccountHolderTokenDocumentsDocumentTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.account_holders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.account_holders>['documents']>[0]
  >,
) {
  return [
    'v1',
    '/v1/account_holders/{account_holder_token}/documents/{document_token}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AccountHoldersAccountHolderTokenDocumentsDocumentTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.account_holders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.account_holders>['documents']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.account_holders>['documents']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AccountHoldersAccountHolderTokenDocumentsDocumentTokenQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .account_holders(toValue(params))
        .documents(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountHoldersAccountHolderTokenDocumentsDocumentToken<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.account_holders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.account_holders>['documents']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.account_holders>['documents']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.account_holders>['documents']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountHoldersAccountHolderTokenDocumentsDocumentTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.account_holders>['documents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AccountHoldersAccountHolderTokenDocumentsDocumentTokenQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .account_holders(toValue(params))
          .documents(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AccountHoldersAccountHolderTokenEntitiesMutationKey() {
  return ['v1', '/v1/account_holders/{account_holder_token}/entities', 'POST'] as const
}

export function getPostV1AccountHoldersAccountHolderTokenEntitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['entities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.account_holders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['entities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.account_holders>['entities']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.account_holders>['entities']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountHoldersAccountHolderTokenEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .account_holders(toValue(params))
        .entities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountHoldersAccountHolderTokenEntities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['entities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.account_holders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['entities']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.account_holders>['entities']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.account_holders>['entities']['post']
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
  const mutationDefaults = getPostV1AccountHoldersAccountHolderTokenEntitiesMutationOptions<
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

export function getDeleteV1AccountHoldersAccountHolderTokenEntitiesEntityTokenMutationKey() {
  return [
    'v1',
    '/v1/account_holders/{account_holder_token}/entities/{entity_token}',
    'DELETE',
  ] as const
}

export function getDeleteV1AccountHoldersAccountHolderTokenEntitiesEntityTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.account_holders>['entities']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.account_holders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.account_holders>['entities']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.account_holders>['entities']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.account_holders>['entities']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.account_holders>['entities']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AccountHoldersAccountHolderTokenEntitiesEntityTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .account_holders(toValue(params))
        .entities(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AccountHoldersAccountHolderTokenEntitiesEntityToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.account_holders>['entities']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.account_holders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.account_holders>['entities']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.account_holders>['entities']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.account_holders>['entities']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.account_holders>['entities']>['delete']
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
    getDeleteV1AccountHoldersAccountHolderTokenEntitiesEntityTokenMutationOptions<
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

export function getV1AccountsQueryKey(options?: Parameters<typeof client.v1.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts', keyArgs] as const
}

export function getV1AccountsQueryOptions(options?: Parameters<typeof client.v1.accounts.get>[0]) {
  return {
    queryKey: getV1AccountsQueryKey(options),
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
      queryKey: getV1AccountsQueryKey(clientOptions),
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

export function getV1AccountsAccountTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
) {
  return ['v1', '/v1/accounts/{account_token}', toValue(params)] as const
}

export function getV1AccountsAccountTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1AccountsAccountTokenMutationKey() {
  return ['v1', '/v1/accounts/{account_token}', 'PATCH'] as const
}

export function getPatchV1AccountsAccountTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accounts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.accounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AccountsAccountTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.accounts(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AccountsAccountToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.accounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.accounts>['patch']>[1]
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
  const mutationDefaults = getPatchV1AccountsAccountTokenMutationOptions<TError, TOnMutateResult>(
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

export function getV1AccountsAccountTokenSpendLimitsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
) {
  return ['v1', '/v1/accounts/{account_token}/spend_limits', toValue(params)] as const
}

export function getV1AccountsAccountTokenSpendLimitsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['spend_limits']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountTokenSpendLimitsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .spend_limits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountTokenSpendLimits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['spend_limits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['spend_limits']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['spend_limits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['spend_limits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountTokenSpendLimitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['spend_limits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountTokenSpendLimitsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .spend_limits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AuthRulesQueryKey(options?: Parameters<typeof client.v2.auth_rules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/auth_rules', keyArgs] as const
}

export function getV2AuthRulesQueryOptions(
  options?: Parameters<typeof client.v2.auth_rules.get>[0],
) {
  return {
    queryKey: getV2AuthRulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.auth_rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2AuthRules<
  TData = Extract<Awaited<ReturnType<typeof client.v2.auth_rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.auth_rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.auth_rules.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.auth_rules.get>>, { error: null }>['data'],
          ReturnType<typeof getV2AuthRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.auth_rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AuthRulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.auth_rules.get({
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

export function getPostV2AuthRulesMutationKey() {
  return ['v2', '/v2/auth_rules', 'POST'] as const
}

export function getPostV2AuthRulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.auth_rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.auth_rules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.auth_rules.post>[0]
      options?: Parameters<typeof client.v2.auth_rules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AuthRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.auth_rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AuthRules<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.auth_rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.auth_rules.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.auth_rules.post>[0]
            options?: Parameters<typeof client.v2.auth_rules.post>[1]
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
  const mutationDefaults = getPostV2AuthRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2AuthRulesAuthRuleTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
) {
  return ['v2', '/v2/auth_rules/{auth_rule_token}', toValue(params)] as const
}

export function getV2AuthRulesAuthRuleTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.auth_rules>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AuthRulesAuthRuleTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .auth_rules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AuthRulesAuthRuleToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AuthRulesAuthRuleTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.auth_rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2AuthRulesAuthRuleTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .auth_rules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2AuthRulesAuthRuleTokenMutationKey() {
  return ['v2', '/v2/auth_rules/{auth_rule_token}', 'DELETE'] as const
}

export function getDeleteV2AuthRulesAuthRuleTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.auth_rules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.auth_rules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2AuthRulesAuthRuleTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.auth_rules(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2AuthRulesAuthRuleToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.auth_rules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.auth_rules>['delete']>[1]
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
  const mutationDefaults = getDeleteV2AuthRulesAuthRuleTokenMutationOptions<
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

export function getPatchV2AuthRulesAuthRuleTokenMutationKey() {
  return ['v2', '/v2/auth_rules/{auth_rule_token}', 'PATCH'] as const
}

export function getPatchV2AuthRulesAuthRuleTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.auth_rules>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.auth_rules>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2AuthRulesAuthRuleTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.auth_rules(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2AuthRulesAuthRuleToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.auth_rules>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.auth_rules>['patch']>[1]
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
  const mutationDefaults = getPatchV2AuthRulesAuthRuleTokenMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV2AuthRulesAuthRuleTokenEntitiesMutationKey() {
  return ['v2', '/v2/auth_rules/{auth_rule_token}/entities', 'PATCH'] as const
}

export function getPatchV2AuthRulesAuthRuleTokenEntitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['entities']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['entities']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.auth_rules>['entities']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.auth_rules>['entities']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2AuthRulesAuthRuleTokenEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .auth_rules(toValue(params))
        .entities.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2AuthRulesAuthRuleTokenEntities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['entities']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['entities']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.auth_rules>['entities']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.auth_rules>['entities']['patch']>[1]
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
  const mutationDefaults = getPatchV2AuthRulesAuthRuleTokenEntitiesMutationOptions<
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

export function getPostV2AuthRulesAuthRuleTokenDraftMutationKey() {
  return ['v2', '/v2/auth_rules/{auth_rule_token}/draft', 'POST'] as const
}

export function getPostV2AuthRulesAuthRuleTokenDraftMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['draft']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['draft']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.auth_rules>['draft']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.auth_rules>['draft']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AuthRulesAuthRuleTokenDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.auth_rules(toValue(params)).draft.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AuthRulesAuthRuleTokenDraft<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['draft']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['draft']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.auth_rules>['draft']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.auth_rules>['draft']['post']>[1]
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
  const mutationDefaults = getPostV2AuthRulesAuthRuleTokenDraftMutationOptions<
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

export function getV2AuthRulesAuthRuleTokenFeaturesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.auth_rules>['features']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/auth_rules/{auth_rule_token}/features', toValue(params), keyArgs] as const
}

export function getV2AuthRulesAuthRuleTokenFeaturesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.auth_rules>['features']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AuthRulesAuthRuleTokenFeaturesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .auth_rules(toValue(params))
        .features.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AuthRulesAuthRuleTokenFeatures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['features']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['features']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['features']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AuthRulesAuthRuleTokenFeaturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.auth_rules>['features']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2AuthRulesAuthRuleTokenFeaturesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .auth_rules(toValue(params))
          .features.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2AuthRulesAuthRuleTokenPromoteMutationKey() {
  return ['v2', '/v2/auth_rules/{auth_rule_token}/promote', 'POST'] as const
}

export function getPostV2AuthRulesAuthRuleTokenPromoteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['promote']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['promote']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.auth_rules>['promote']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.auth_rules>['promote']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AuthRulesAuthRuleTokenPromoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .auth_rules(toValue(params))
        .promote.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AuthRulesAuthRuleTokenPromote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['promote']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['promote']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.auth_rules>['promote']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.auth_rules>['promote']['post']>[1]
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
  const mutationDefaults = getPostV2AuthRulesAuthRuleTokenPromoteMutationOptions<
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

export function getV2AuthRulesAuthRuleTokenVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
) {
  return ['v2', '/v2/auth_rules/{auth_rule_token}/versions', toValue(params)] as const
}

export function getV2AuthRulesAuthRuleTokenVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.auth_rules>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AuthRulesAuthRuleTokenVersionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .auth_rules(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AuthRulesAuthRuleTokenVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['versions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AuthRulesAuthRuleTokenVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.auth_rules>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2AuthRulesAuthRuleTokenVersionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .auth_rules(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AuthRulesAuthRuleTokenReportQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options: Parameters<ReturnType<typeof client.v2.auth_rules>['report']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/auth_rules/{auth_rule_token}/report', toValue(params), keyArgs] as const
}

export function getV2AuthRulesAuthRuleTokenReportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options: Parameters<ReturnType<typeof client.v2.auth_rules>['report']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AuthRulesAuthRuleTokenReportQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .auth_rules(toValue(params))
        .report.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AuthRulesAuthRuleTokenReport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['report']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['report']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['report']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AuthRulesAuthRuleTokenReportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.auth_rules>['report']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2AuthRulesAuthRuleTokenReportQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .auth_rules(toValue(params))
          .report.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AuthRulesAuthRuleTokenBacktestsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/auth_rules/{auth_rule_token}/backtests', toValue(params), keyArgs] as const
}

export function getV2AuthRulesAuthRuleTokenBacktestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AuthRulesAuthRuleTokenBacktestsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .auth_rules(toValue(params))
        .backtests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AuthRulesAuthRuleTokenBacktests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AuthRulesAuthRuleTokenBacktestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2AuthRulesAuthRuleTokenBacktestsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .auth_rules(toValue(params))
          .backtests.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2AuthRulesAuthRuleTokenBacktestsMutationKey() {
  return ['v2', '/v2/auth_rules/{auth_rule_token}/backtests', 'POST'] as const
}

export function getPostV2AuthRulesAuthRuleTokenBacktestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AuthRulesAuthRuleTokenBacktestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .auth_rules(toValue(params))
        .backtests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AuthRulesAuthRuleTokenBacktests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']['post']>[1]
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
  const mutationDefaults = getPostV2AuthRulesAuthRuleTokenBacktestsMutationOptions<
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

export function getV2AuthRulesAuthRuleTokenBacktestsAuthRuleBacktestTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']>[0]>,
) {
  return [
    'v2',
    '/v2/auth_rules/{auth_rule_token}/backtests/{auth_rule_backtest_token}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2AuthRulesAuthRuleTokenBacktestsAuthRuleBacktestTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2AuthRulesAuthRuleTokenBacktestsAuthRuleBacktestTokenQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .auth_rules(toValue(params))
        .backtests(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AuthRulesAuthRuleTokenBacktestsAuthRuleBacktestToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.auth_rules>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AuthRulesAuthRuleTokenBacktestsAuthRuleBacktestTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AuthRulesAuthRuleTokenBacktestsAuthRuleBacktestTokenQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .auth_rules(toValue(params))
          .backtests(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AuthRulesResultsQueryKey(
  options?: Parameters<typeof client.v2.auth_rules.results.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/auth_rules/results', keyArgs] as const
}

export function getV2AuthRulesResultsQueryOptions(
  options?: Parameters<typeof client.v2.auth_rules.results.get>[0],
) {
  return {
    queryKey: getV2AuthRulesResultsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.auth_rules.results.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2AuthRulesResults<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.auth_rules.results.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.auth_rules.results.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.auth_rules.results.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.auth_rules.results.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AuthRulesResultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.auth_rules.results.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AuthRulesResultsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.auth_rules.results.get({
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

export function getV1CardsCardTokenSignalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
) {
  return ['v1', '/v1/cards/{card_token}/signals', toValue(params)] as const
}

export function getV1CardsCardTokenSignalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.cards>['signals']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CardsCardTokenSignalsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .cards(toValue(params))
        .signals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CardsCardTokenSignals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['signals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['signals']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['signals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['signals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CardsCardTokenSignalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.cards>['signals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CardsCardTokenSignalsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .cards(toValue(params))
          .signals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AccountsAccountTokenSignalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
) {
  return ['v1', '/v1/accounts/{account_token}/signals', toValue(params)] as const
}

export function getV1AccountsAccountTokenSignalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['signals']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountTokenSignalsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .signals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountTokenSignals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['signals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['signals']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['signals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['signals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountTokenSignalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['signals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountTokenSignalsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .signals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AuthStreamSecretQueryKey() {
  return ['v1', '/v1/auth_stream/secret'] as const
}

export function getV1AuthStreamSecretQueryOptions(
  options?: Parameters<typeof client.v1.auth_stream.secret.get>[0],
) {
  return {
    queryKey: getV1AuthStreamSecretQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.auth_stream.secret.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AuthStreamSecret<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.auth_stream.secret.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth_stream.secret.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.auth_stream.secret.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.auth_stream.secret.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AuthStreamSecretQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.auth_stream.secret.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AuthStreamSecretQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.auth_stream.secret.get({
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

export function getPostV1AuthStreamSecretRotateMutationKey() {
  return ['v1', '/v1/auth_stream/secret/rotate', 'POST'] as const
}

export function getPostV1AuthStreamSecretRotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth_stream.secret.rotate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.auth_stream.secret.rotate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.auth_stream.secret.rotate.post>[0]
      options?: Parameters<typeof client.v1.auth_stream.secret.rotate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AuthStreamSecretRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.auth_stream.secret.rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AuthStreamSecretRotate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth_stream.secret.rotate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.auth_stream.secret.rotate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.auth_stream.secret.rotate.post>[0]
            options?: Parameters<typeof client.v1.auth_stream.secret.rotate.post>[1]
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
  const mutationDefaults = getPostV1AuthStreamSecretRotateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BalancesQueryKey(options?: Parameters<typeof client.v1.balances.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/balances', keyArgs] as const
}

export function getV1BalancesQueryOptions(options?: Parameters<typeof client.v1.balances.get>[0]) {
  return {
    queryKey: getV1BalancesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.balances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Balances<
  TData = Extract<Awaited<ReturnType<typeof client.v1.balances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.balances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.balances.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.balances.get>>, { error: null }>['data'],
          ReturnType<typeof getV1BalancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.balances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BalancesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.balances.get({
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

export function getV1CardProgramsQueryKey(
  options?: Parameters<typeof client.v1.card_programs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/card_programs', keyArgs] as const
}

export function getV1CardProgramsQueryOptions(
  options?: Parameters<typeof client.v1.card_programs.get>[0],
) {
  return {
    queryKey: getV1CardProgramsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.card_programs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1CardPrograms<
  TData = Extract<Awaited<ReturnType<typeof client.v1.card_programs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.card_programs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.card_programs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.card_programs.get>>, { error: null }>['data'],
          ReturnType<typeof getV1CardProgramsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.card_programs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CardProgramsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.card_programs.get({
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

export function getV1CardProgramsCardProgramTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.card_programs>[0]>,
) {
  return ['v1', '/v1/card_programs/{card_program_token}', toValue(params)] as const
}

export function getV1CardProgramsCardProgramTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.card_programs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.card_programs>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CardProgramsCardProgramTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .card_programs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CardProgramsCardProgramToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.card_programs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.card_programs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.card_programs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.card_programs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.card_programs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CardProgramsCardProgramTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.card_programs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CardProgramsCardProgramTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .card_programs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1CardsQueryKey(options?: Parameters<typeof client.v1.cards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/cards', keyArgs] as const
}

export function getV1CardsQueryOptions(options?: Parameters<typeof client.v1.cards.get>[0]) {
  return {
    queryKey: getV1CardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.cards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Cards<
  TData = Extract<Awaited<ReturnType<typeof client.v1.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.cards.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.cards.get>>, { error: null }>['data'],
          ReturnType<typeof getV1CardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.cards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.cards.get({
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

export function getPostV1CardsMutationKey() {
  return ['v1', '/v1/cards', 'POST'] as const
}

export function getPostV1CardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.cards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.cards.post>[0]
      options?: Parameters<typeof client.v1.cards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Cards<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.cards.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.cards.post>[0]
            options?: Parameters<typeof client.v1.cards.post>[1]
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
  const mutationDefaults = getPostV1CardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CardsSearchByPanMutationKey() {
  return ['v1', '/v1/cards/search_by_pan', 'POST'] as const
}

export function getPostV1CardsSearchByPanMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cards.search_by_pan.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.cards.search_by_pan.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.cards.search_by_pan.post>[0]
      options?: Parameters<typeof client.v1.cards.search_by_pan.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CardsSearchByPanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cards.search_by_pan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CardsSearchByPan<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cards.search_by_pan.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.cards.search_by_pan.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.cards.search_by_pan.post>[0]
            options?: Parameters<typeof client.v1.cards.search_by_pan.post>[1]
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
  const mutationDefaults = getPostV1CardsSearchByPanMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CardsCardTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
) {
  return ['v1', '/v1/cards/{card_token}', toValue(params)] as const
}

export function getV1CardsCardTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.cards>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CardsCardTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .cards(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CardsCardToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.cards>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CardsCardTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.cards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CardsCardTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .cards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1CardsCardTokenMutationKey() {
  return ['v1', '/v1/cards/{card_token}', 'PATCH'] as const
}

export function getPatchV1CardsCardTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.cards>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cards>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.cards>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.cards>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1CardsCardTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cards(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1CardsCardToken<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.cards>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.cards>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['patch']>[1]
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
  const mutationDefaults = getPatchV1CardsCardTokenMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CardsCardTokenBalancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.cards>['balances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/cards/{card_token}/balances', toValue(params), keyArgs] as const
}

export function getV1CardsCardTokenBalancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.cards>['balances']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CardsCardTokenBalancesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .cards(toValue(params))
        .balances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CardsCardTokenBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['balances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['balances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['balances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CardsCardTokenBalancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.cards>['balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CardsCardTokenBalancesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .cards(toValue(params))
          .balances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1CardsCardTokenFinancialTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.cards>['financial_transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/cards/{card_token}/financial_transactions', toValue(params), keyArgs] as const
}

export function getV1CardsCardTokenFinancialTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.cards>['financial_transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CardsCardTokenFinancialTransactionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .cards(toValue(params))
        .financial_transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CardsCardTokenFinancialTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CardsCardTokenFinancialTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.cards>['financial_transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1CardsCardTokenFinancialTransactionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .cards(toValue(params))
          .financial_transactions.get({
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

export function getV1CardsCardTokenFinancialTransactionsFinancialTransactionTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.cards>['financial_transactions']>[0]
  >,
) {
  return [
    'v1',
    '/v1/cards/{card_token}/financial_transactions/{financial_transaction_token}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1CardsCardTokenFinancialTransactionsFinancialTransactionTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.cards>['financial_transactions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1CardsCardTokenFinancialTransactionsFinancialTransactionTokenQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .cards(toValue(params))
        .financial_transactions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CardsCardTokenFinancialTransactionsFinancialTransactionToken<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.cards>['financial_transactions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1CardsCardTokenFinancialTransactionsFinancialTransactionTokenQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1CardsCardTokenFinancialTransactionsFinancialTransactionTokenQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .cards(toValue(params))
          .financial_transactions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1CardsCardTokenProvisionMutationKey() {
  return ['v1', '/v1/cards/{card_token}/provision', 'POST'] as const
}

export function getPostV1CardsCardTokenProvisionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['provision']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cards>['provision']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.cards>['provision']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.cards>['provision']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CardsCardTokenProvisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cards(toValue(params)).provision.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CardsCardTokenProvision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['provision']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['provision']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.cards>['provision']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['provision']['post']>[1]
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
  const mutationDefaults = getPostV1CardsCardTokenProvisionMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1CardsCardTokenWebProvisionMutationKey() {
  return ['v1', '/v1/cards/{card_token}/web_provision', 'POST'] as const
}

export function getPostV1CardsCardTokenWebProvisionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['web_provision']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cards>['web_provision']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.cards>['web_provision']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.cards>['web_provision']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CardsCardTokenWebProvisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .cards(toValue(params))
        .web_provision.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CardsCardTokenWebProvision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['web_provision']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['web_provision']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.cards>['web_provision']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['web_provision']['post']>[1]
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
  const mutationDefaults = getPostV1CardsCardTokenWebProvisionMutationOptions<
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

export function getPostV1CardsCardTokenReissueMutationKey() {
  return ['v1', '/v1/cards/{card_token}/reissue', 'POST'] as const
}

export function getPostV1CardsCardTokenReissueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['reissue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cards>['reissue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.cards>['reissue']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.cards>['reissue']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CardsCardTokenReissueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cards(toValue(params)).reissue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CardsCardTokenReissue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['reissue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['reissue']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.cards>['reissue']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['reissue']['post']>[1]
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
  const mutationDefaults = getPostV1CardsCardTokenReissueMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1CardsCardTokenRenewMutationKey() {
  return ['v1', '/v1/cards/{card_token}/renew', 'POST'] as const
}

export function getPostV1CardsCardTokenRenewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['renew']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cards>['renew']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.cards>['renew']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.cards>['renew']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CardsCardTokenRenewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cards(toValue(params)).renew.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CardsCardTokenRenew<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['renew']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['renew']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.cards>['renew']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['renew']['post']>[1]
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
  const mutationDefaults = getPostV1CardsCardTokenRenewMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1CardsCardTokenReassignAccountMutationKey() {
  return ['v1', '/v1/cards/{card_token}/reassign_account', 'POST'] as const
}

export function getPostV1CardsCardTokenReassignAccountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['reassign_account']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cards>['reassign_account']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.cards>['reassign_account']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.cards>['reassign_account']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CardsCardTokenReassignAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .cards(toValue(params))
        .reassign_account.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CardsCardTokenReassignAccount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['reassign_account']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['reassign_account']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.cards>['reassign_account']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['reassign_account']['post']>[1]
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
  const mutationDefaults = getPostV1CardsCardTokenReassignAccountMutationOptions<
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

export function getPostV1CardsCardTokenConvertPhysicalMutationKey() {
  return ['v1', '/v1/cards/{card_token}/convert_physical', 'POST'] as const
}

export function getPostV1CardsCardTokenConvertPhysicalMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['convert_physical']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cards>['convert_physical']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.cards>['convert_physical']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.cards>['convert_physical']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CardsCardTokenConvertPhysicalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .cards(toValue(params))
        .convert_physical.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CardsCardTokenConvertPhysical<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['convert_physical']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['convert_physical']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.cards>['convert_physical']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['convert_physical']['post']>[1]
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
  const mutationDefaults = getPostV1CardsCardTokenConvertPhysicalMutationOptions<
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

export function getV1CardsCardTokenSpendLimitsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
) {
  return ['v1', '/v1/cards/{card_token}/spend_limits', toValue(params)] as const
}

export function getV1CardsCardTokenSpendLimitsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.cards>['spend_limits']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CardsCardTokenSpendLimitsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .cards(toValue(params))
        .spend_limits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CardsCardTokenSpendLimits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['spend_limits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['spend_limits']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['spend_limits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['spend_limits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CardsCardTokenSpendLimitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.cards>['spend_limits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CardsCardTokenSpendLimitsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .cards(toValue(params))
          .spend_limits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1CardsCardTokenEmbedMutationKey() {
  return ['v1', '/v1/cards/{card_token}/embed', 'POST'] as const
}

export function getPostV1CardsCardTokenEmbedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['embed']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cards>['embed']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.cards>['embed']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.cards>['embed']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CardsCardTokenEmbedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cards(toValue(params)).embed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CardsCardTokenEmbed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['embed']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['embed']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.cards>['embed']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['embed']['post']>[1]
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
  const mutationDefaults = getPostV1CardsCardTokenEmbedMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1CardAuthorizationsEventTokenChallengeResponseMutationKey() {
  return ['v1', '/v1/card_authorizations/{event_token}/challenge_response', 'POST'] as const
}

export function getPostV1CardAuthorizationsEventTokenChallengeResponseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.card_authorizations>['challenge_response']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.card_authorizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.card_authorizations>['challenge_response']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.card_authorizations>['challenge_response']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.card_authorizations>['challenge_response']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CardAuthorizationsEventTokenChallengeResponseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .card_authorizations(toValue(params))
        .challenge_response.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CardAuthorizationsEventTokenChallengeResponse<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.card_authorizations>['challenge_response']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.card_authorizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.card_authorizations>['challenge_response']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.card_authorizations>['challenge_response']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.card_authorizations>['challenge_response']['post']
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
  const mutationDefaults = getPostV1CardAuthorizationsEventTokenChallengeResponseMutationOptions<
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

export function getV1CardBulkOrdersQueryKey(
  options?: Parameters<typeof client.v1.card_bulk_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/card_bulk_orders', keyArgs] as const
}

export function getV1CardBulkOrdersQueryOptions(
  options?: Parameters<typeof client.v1.card_bulk_orders.get>[0],
) {
  return {
    queryKey: getV1CardBulkOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.card_bulk_orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1CardBulkOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.card_bulk_orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.card_bulk_orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.card_bulk_orders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.card_bulk_orders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CardBulkOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.card_bulk_orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CardBulkOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.card_bulk_orders.get({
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

export function getPostV1CardBulkOrdersMutationKey() {
  return ['v1', '/v1/card_bulk_orders', 'POST'] as const
}

export function getPostV1CardBulkOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.card_bulk_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.card_bulk_orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.card_bulk_orders.post>[0]
      options?: Parameters<typeof client.v1.card_bulk_orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CardBulkOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.card_bulk_orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CardBulkOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.card_bulk_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.card_bulk_orders.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.card_bulk_orders.post>[0]
            options?: Parameters<typeof client.v1.card_bulk_orders.post>[1]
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
  const mutationDefaults = getPostV1CardBulkOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CardBulkOrdersBulkOrderTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.card_bulk_orders>[0]>,
) {
  return ['v1', '/v1/card_bulk_orders/{bulk_order_token}', toValue(params)] as const
}

export function getV1CardBulkOrdersBulkOrderTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.card_bulk_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.card_bulk_orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CardBulkOrdersBulkOrderTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .card_bulk_orders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CardBulkOrdersBulkOrderToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.card_bulk_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.card_bulk_orders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.card_bulk_orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.card_bulk_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.card_bulk_orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CardBulkOrdersBulkOrderTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.card_bulk_orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CardBulkOrdersBulkOrderTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .card_bulk_orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1CardBulkOrdersBulkOrderTokenMutationKey() {
  return ['v1', '/v1/card_bulk_orders/{bulk_order_token}', 'PATCH'] as const
}

export function getPatchV1CardBulkOrdersBulkOrderTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.card_bulk_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.card_bulk_orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.card_bulk_orders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.card_bulk_orders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.card_bulk_orders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1CardBulkOrdersBulkOrderTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.card_bulk_orders(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1CardBulkOrdersBulkOrderToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.card_bulk_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.card_bulk_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.card_bulk_orders>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.card_bulk_orders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.card_bulk_orders>['patch']>[1]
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
  const mutationDefaults = getPatchV1CardBulkOrdersBulkOrderTokenMutationOptions<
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

export function getV1DigitalCardArtQueryKey(
  options?: Parameters<typeof client.v1.digital_card_art.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/digital_card_art', keyArgs] as const
}

export function getV1DigitalCardArtQueryOptions(
  options?: Parameters<typeof client.v1.digital_card_art.get>[0],
) {
  return {
    queryKey: getV1DigitalCardArtQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.digital_card_art.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1DigitalCardArt<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.digital_card_art.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.digital_card_art.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.digital_card_art.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.digital_card_art.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DigitalCardArtQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.digital_card_art.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1DigitalCardArtQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.digital_card_art.get({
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

export function getV1DigitalCardArtDigitalCardArtTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.digital_card_art>[0]>,
) {
  return ['v1', '/v1/digital_card_art/{digital_card_art_token}', toValue(params)] as const
}

export function getV1DigitalCardArtDigitalCardArtTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.digital_card_art>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.digital_card_art>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DigitalCardArtDigitalCardArtTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .digital_card_art(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DigitalCardArtDigitalCardArtToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.digital_card_art>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.digital_card_art>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.digital_card_art>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.digital_card_art>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.digital_card_art>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DigitalCardArtDigitalCardArtTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.digital_card_art>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DigitalCardArtDigitalCardArtTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .digital_card_art(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DisputesQueryKey(options?: Parameters<typeof client.v1.disputes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/disputes', keyArgs] as const
}

export function getV1DisputesQueryOptions(options?: Parameters<typeof client.v1.disputes.get>[0]) {
  return {
    queryKey: getV1DisputesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.disputes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Disputes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.disputes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.disputes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.disputes.get>>, { error: null }>['data'],
          ReturnType<typeof getV1DisputesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.disputes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1DisputesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.disputes.get({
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

export function getPostV1DisputesMutationKey() {
  return ['v1', '/v1/disputes', 'POST'] as const
}

export function getPostV1DisputesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.disputes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.disputes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.disputes.post>[0]
      options?: Parameters<typeof client.v1.disputes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DisputesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.disputes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Disputes<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.disputes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.disputes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.disputes.post>[0]
            options?: Parameters<typeof client.v1.disputes.post>[1]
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
  const mutationDefaults = getPostV1DisputesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DisputesDisputeTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.disputes>[0]>,
) {
  return ['v1', '/v1/disputes/{dispute_token}', toValue(params)] as const
}

export function getV1DisputesDisputeTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.disputes>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.disputes>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DisputesDisputeTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .disputes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DisputesDisputeToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.disputes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DisputesDisputeTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.disputes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DisputesDisputeTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .disputes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1DisputesDisputeTokenMutationKey() {
  return ['v1', '/v1/disputes/{dispute_token}', 'DELETE'] as const
}

export function getDeleteV1DisputesDisputeTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.disputes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.disputes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DisputesDisputeTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.disputes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DisputesDisputeToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.disputes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.disputes>['delete']>[1]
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
  const mutationDefaults = getDeleteV1DisputesDisputeTokenMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1DisputesDisputeTokenMutationKey() {
  return ['v1', '/v1/disputes/{dispute_token}', 'PATCH'] as const
}

export function getPatchV1DisputesDisputeTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.disputes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.disputes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DisputesDisputeTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.disputes(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1DisputesDisputeToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.disputes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.disputes>['patch']>[1]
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
  const mutationDefaults = getPatchV1DisputesDisputeTokenMutationOptions<TError, TOnMutateResult>(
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

export function getV1DisputesDisputeTokenEvidencesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.disputes>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.disputes>['evidences']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/disputes/{dispute_token}/evidences', toValue(params), keyArgs] as const
}

export function getV1DisputesDisputeTokenEvidencesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.disputes>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.disputes>['evidences']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DisputesDisputeTokenEvidencesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .disputes(toValue(params))
        .evidences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DisputesDisputeTokenEvidences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.disputes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DisputesDisputeTokenEvidencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.disputes>['evidences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DisputesDisputeTokenEvidencesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .disputes(toValue(params))
          .evidences.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1DisputesDisputeTokenEvidencesMutationKey() {
  return ['v1', '/v1/disputes/{dispute_token}/evidences', 'POST'] as const
}

export function getPostV1DisputesDisputeTokenEvidencesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.disputes>['evidences']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.disputes>['evidences']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DisputesDisputeTokenEvidencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .disputes(toValue(params))
        .evidences.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DisputesDisputeTokenEvidences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.disputes>['evidences']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.disputes>['evidences']['post']>[1]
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
  const mutationDefaults = getPostV1DisputesDisputeTokenEvidencesMutationOptions<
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

export function getV1DisputesDisputeTokenEvidencesEvidenceTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.disputes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.disputes>['evidences']>[0]>,
) {
  return [
    'v1',
    '/v1/disputes/{dispute_token}/evidences/{evidence_token}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1DisputesDisputeTokenEvidencesEvidenceTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.disputes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.disputes>['evidences']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1DisputesDisputeTokenEvidencesEvidenceTokenQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .disputes(toValue(params))
        .evidences(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DisputesDisputeTokenEvidencesEvidenceToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.disputes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.disputes>['evidences']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DisputesDisputeTokenEvidencesEvidenceTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1DisputesDisputeTokenEvidencesEvidenceTokenQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .disputes(toValue(params))
          .evidences(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1DisputesDisputeTokenEvidencesEvidenceTokenMutationKey() {
  return ['v1', '/v1/disputes/{dispute_token}/evidences/{evidence_token}', 'DELETE'] as const
}

export function getDeleteV1DisputesDisputeTokenEvidencesEvidenceTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.disputes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.disputes>['evidences']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DisputesDisputeTokenEvidencesEvidenceTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .disputes(toValue(params))
        .evidences(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DisputesDisputeTokenEvidencesEvidenceToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.disputes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.disputes>['evidences']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['delete']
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
  const mutationDefaults = getDeleteV1DisputesDisputeTokenEvidencesEvidenceTokenMutationOptions<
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

export function getV1EmbedCardQueryKey(options: Parameters<typeof client.v1.embed.card.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/embed/card', keyArgs] as const
}

export function getV1EmbedCardQueryOptions(
  options: Parameters<typeof client.v1.embed.card.get>[0],
) {
  return {
    queryKey: getV1EmbedCardQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.embed.card.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmbedCard<
  TData = Extract<Awaited<ReturnType<typeof client.v1.embed.card.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.embed.card.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.embed.card.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.embed.card.get>>, { error: null }>['data'],
          ReturnType<typeof getV1EmbedCardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.embed.card.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EmbedCardQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.embed.card.get({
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

export function getV1EmbedQueryKey(options: Parameters<typeof client.v1.embed.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/embed', keyArgs] as const
}

export function getV1EmbedQueryOptions(options: Parameters<typeof client.v1.embed.get>[0]) {
  return {
    queryKey: getV1EmbedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.embed.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Embed<
  TData = Extract<Awaited<ReturnType<typeof client.v1.embed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.embed.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.embed.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.embed.get>>, { error: null }>['data'],
          ReturnType<typeof getV1EmbedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.embed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EmbedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.embed.get({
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

export function getV1FraudTransactionsTransactionTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.fraud.transactions>[0]>,
) {
  return ['v1', '/v1/fraud/transactions/{transaction_token}', toValue(params)] as const
}

export function getV1FraudTransactionsTransactionTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.fraud.transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.fraud.transactions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FraudTransactionsTransactionTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.fraud
        .transactions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FraudTransactionsTransactionToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.fraud.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.fraud.transactions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.fraud.transactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.fraud.transactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.fraud.transactions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FraudTransactionsTransactionTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.fraud.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FraudTransactionsTransactionTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.fraud
          .transactions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1FraudTransactionsTransactionTokenMutationKey() {
  return ['v1', '/v1/fraud/transactions/{transaction_token}', 'POST'] as const
}

export function getPostV1FraudTransactionsTransactionTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.fraud.transactions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.fraud.transactions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.fraud.transactions>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.fraud.transactions>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.fraud.transactions>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FraudTransactionsTransactionTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.fraud
        .transactions(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FraudTransactionsTransactionToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.fraud.transactions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.fraud.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.fraud.transactions>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.fraud.transactions>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.fraud.transactions>['post']>[1]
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
  const mutationDefaults = getPostV1FraudTransactionsTransactionTokenMutationOptions<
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

export function getV1TransactionsTransactionTokenEnhancedCommercialDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transactions>[0]>,
) {
  return [
    'v1',
    '/v1/transactions/{transaction_token}/enhanced_commercial_data',
    toValue(params),
  ] as const
}

export function getV1TransactionsTransactionTokenEnhancedCommercialDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transactions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.transactions>['enhanced_commercial_data']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1TransactionsTransactionTokenEnhancedCommercialDataQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .transactions(toValue(params))
        .enhanced_commercial_data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TransactionsTransactionTokenEnhancedCommercialData<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transactions>['enhanced_commercial_data']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transactions>['enhanced_commercial_data']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.transactions>['enhanced_commercial_data']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.transactions>['enhanced_commercial_data']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TransactionsTransactionTokenEnhancedCommercialDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.transactions>['enhanced_commercial_data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1TransactionsTransactionTokenEnhancedCommercialDataQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .transactions(toValue(params))
          .enhanced_commercial_data.get({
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

export function getPostV1TransactionsTransactionTokenExpireAuthorizationMutationKey() {
  return ['v1', '/v1/transactions/{transaction_token}/expire_authorization', 'POST'] as const
}

export function getPostV1TransactionsTransactionTokenExpireAuthorizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transactions>['expire_authorization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.transactions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.transactions>['expire_authorization']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v1.transactions>['expire_authorization']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.transactions>['expire_authorization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TransactionsTransactionTokenExpireAuthorizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .transactions(toValue(params))
        .expire_authorization.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TransactionsTransactionTokenExpireAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transactions>['expire_authorization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.transactions>['expire_authorization']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.transactions>['expire_authorization']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.transactions>['expire_authorization']['post']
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
  const mutationDefaults = getPostV1TransactionsTransactionTokenExpireAuthorizationMutationOptions<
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

export function getPostV1TransactionsTransactionTokenRouteMutationKey() {
  return ['v1', '/v1/transactions/{transaction_token}/route', 'POST'] as const
}

export function getPostV1TransactionsTransactionTokenRouteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['route']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.transactions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['route']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.transactions>['route']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.transactions>['route']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TransactionsTransactionTokenRouteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .transactions(toValue(params))
        .route.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TransactionsTransactionTokenRoute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['route']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['route']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.transactions>['route']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.transactions>['route']['post']>[1]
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
  const mutationDefaults = getPostV1TransactionsTransactionTokenRouteMutationOptions<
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

export function getV1TransactionsEventsEventTokenEnhancedCommercialDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transactions.events>[0]>,
) {
  return [
    'v1',
    '/v1/transactions/events/{event_token}/enhanced_commercial_data',
    toValue(params),
  ] as const
}

export function getV1TransactionsEventsEventTokenEnhancedCommercialDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transactions.events>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.transactions.events>['enhanced_commercial_data']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1TransactionsEventsEventTokenEnhancedCommercialDataQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.transactions
        .events(toValue(params))
        .enhanced_commercial_data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TransactionsEventsEventTokenEnhancedCommercialData<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.transactions.events>['enhanced_commercial_data']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.transactions.events>['enhanced_commercial_data']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transactions.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.transactions.events>['enhanced_commercial_data']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.transactions.events>['enhanced_commercial_data']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TransactionsEventsEventTokenEnhancedCommercialDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.transactions.events>['enhanced_commercial_data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1TransactionsEventsEventTokenEnhancedCommercialDataQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.transactions
          .events(toValue(params))
          .enhanced_commercial_data.get({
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

export function getV1EventSubscriptionsQueryKey(
  options?: Parameters<typeof client.v1.event_subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/event_subscriptions', keyArgs] as const
}

export function getV1EventSubscriptionsQueryOptions(
  options?: Parameters<typeof client.v1.event_subscriptions.get>[0],
) {
  return {
    queryKey: getV1EventSubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.event_subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EventSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.event_subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.event_subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.event_subscriptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.event_subscriptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EventSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.event_subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EventSubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.event_subscriptions.get({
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

export function getPostV1EventSubscriptionsMutationKey() {
  return ['v1', '/v1/event_subscriptions', 'POST'] as const
}

export function getPostV1EventSubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.event_subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.event_subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.event_subscriptions.post>[0]
      options?: Parameters<typeof client.v1.event_subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EventSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.event_subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EventSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.event_subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.event_subscriptions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.event_subscriptions.post>[0]
            options?: Parameters<typeof client.v1.event_subscriptions.post>[1]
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
  const mutationDefaults = getPostV1EventSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1EventSubscriptionsEventSubscriptionTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>,
) {
  return ['v1', '/v1/event_subscriptions/{event_subscription_token}', toValue(params)] as const
}

export function getV1EventSubscriptionsEventSubscriptionTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1EventSubscriptionsEventSubscriptionTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .event_subscriptions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1EventSubscriptionsEventSubscriptionToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EventSubscriptionsEventSubscriptionTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1EventSubscriptionsEventSubscriptionTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .event_subscriptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1EventSubscriptionsEventSubscriptionTokenMutationKey() {
  return ['v1', '/v1/event_subscriptions/{event_subscription_token}', 'DELETE'] as const
}

export function getDeleteV1EventSubscriptionsEventSubscriptionTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.event_subscriptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1EventSubscriptionsEventSubscriptionTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .event_subscriptions(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1EventSubscriptionsEventSubscriptionToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.event_subscriptions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['delete']>[1]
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
  const mutationDefaults = getDeleteV1EventSubscriptionsEventSubscriptionTokenMutationOptions<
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

export function getPatchV1EventSubscriptionsEventSubscriptionTokenMutationKey() {
  return ['v1', '/v1/event_subscriptions/{event_subscription_token}', 'PATCH'] as const
}

export function getPatchV1EventSubscriptionsEventSubscriptionTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.event_subscriptions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1EventSubscriptionsEventSubscriptionTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .event_subscriptions(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1EventSubscriptionsEventSubscriptionToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.event_subscriptions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['patch']>[1]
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
  const mutationDefaults = getPatchV1EventSubscriptionsEventSubscriptionTokenMutationOptions<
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

export function getV1EventSubscriptionsEventSubscriptionTokenAttemptsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['attempts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/event_subscriptions/{event_subscription_token}/attempts',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1EventSubscriptionsEventSubscriptionTokenAttemptsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['attempts']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1EventSubscriptionsEventSubscriptionTokenAttemptsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .event_subscriptions(toValue(params))
        .attempts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1EventSubscriptionsEventSubscriptionTokenAttempts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['attempts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.event_subscriptions>['attempts']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.event_subscriptions>['attempts']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.event_subscriptions>['attempts']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EventSubscriptionsEventSubscriptionTokenAttemptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['attempts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1EventSubscriptionsEventSubscriptionTokenAttemptsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .event_subscriptions(toValue(params))
          .attempts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1EventSubscriptionsEventSubscriptionTokenRecoverMutationKey() {
  return ['v1', '/v1/event_subscriptions/{event_subscription_token}/recover', 'POST'] as const
}

export function getPostV1EventSubscriptionsEventSubscriptionTokenRecoverMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.event_subscriptions>['recover']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['recover']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.event_subscriptions>['recover']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['recover']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EventSubscriptionsEventSubscriptionTokenRecoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .event_subscriptions(toValue(params))
        .recover.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EventSubscriptionsEventSubscriptionTokenRecover<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.event_subscriptions>['recover']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.event_subscriptions>['recover']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.event_subscriptions>['recover']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.event_subscriptions>['recover']['post']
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
  const mutationDefaults = getPostV1EventSubscriptionsEventSubscriptionTokenRecoverMutationOptions<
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

export function getPostV1EventSubscriptionsEventSubscriptionTokenReplayMissingMutationKey() {
  return [
    'v1',
    '/v1/event_subscriptions/{event_subscription_token}/replay_missing',
    'POST',
  ] as const
}

export function getPostV1EventSubscriptionsEventSubscriptionTokenReplayMissingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.event_subscriptions>['replay_missing']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.event_subscriptions>['replay_missing']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v1.event_subscriptions>['replay_missing']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.event_subscriptions>['replay_missing']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EventSubscriptionsEventSubscriptionTokenReplayMissingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .event_subscriptions(toValue(params))
        .replay_missing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EventSubscriptionsEventSubscriptionTokenReplayMissing<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.event_subscriptions>['replay_missing']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.event_subscriptions>['replay_missing']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.event_subscriptions>['replay_missing']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.event_subscriptions>['replay_missing']['post']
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
    getPostV1EventSubscriptionsEventSubscriptionTokenReplayMissingMutationOptions<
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

export function getV1EventSubscriptionsEventSubscriptionTokenSecretQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>,
) {
  return [
    'v1',
    '/v1/event_subscriptions/{event_subscription_token}/secret',
    toValue(params),
  ] as const
}

export function getV1EventSubscriptionsEventSubscriptionTokenSecretQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['secret']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1EventSubscriptionsEventSubscriptionTokenSecretQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .event_subscriptions(toValue(params))
        .secret.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1EventSubscriptionsEventSubscriptionTokenSecret<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['secret']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['secret']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['secret']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['secret']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EventSubscriptionsEventSubscriptionTokenSecretQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['secret']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1EventSubscriptionsEventSubscriptionTokenSecretQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .event_subscriptions(toValue(params))
          .secret.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1EventSubscriptionsEventSubscriptionTokenSecretRotateMutationKey() {
  return ['v1', '/v1/event_subscriptions/{event_subscription_token}/secret/rotate', 'POST'] as const
}

export function getPostV1EventSubscriptionsEventSubscriptionTokenSecretRotateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.event_subscriptions>['secret']['rotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.event_subscriptions>['secret']['rotate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v1.event_subscriptions>['secret']['rotate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.event_subscriptions>['secret']['rotate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EventSubscriptionsEventSubscriptionTokenSecretRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .event_subscriptions(toValue(params))
        .secret.rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EventSubscriptionsEventSubscriptionTokenSecretRotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.event_subscriptions>['secret']['rotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.event_subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.event_subscriptions>['secret']['rotate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.event_subscriptions>['secret']['rotate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.event_subscriptions>['secret']['rotate']['post']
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
    getPostV1EventSubscriptionsEventSubscriptionTokenSecretRotateMutationOptions<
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

export function getV1EventsQueryKey(options?: Parameters<typeof client.v1.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/events', keyArgs] as const
}

export function getV1EventsQueryOptions(options?: Parameters<typeof client.v1.events.get>[0]) {
  return {
    queryKey: getV1EventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Events<
  TData = Extract<Awaited<ReturnType<typeof client.v1.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.events.get>>, { error: null }>['data'],
          ReturnType<typeof getV1EventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.events.get({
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

export function getV1EventsEventTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.events>[0]>,
) {
  return ['v1', '/v1/events/{event_token}', toValue(params)] as const
}

export function getV1EventsEventTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.events>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.events>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1EventsEventTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .events(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1EventsEventToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.events>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.events>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EventsEventTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1EventsEventTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .events(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1EventsEventTokenAttemptsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.events>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.events>['attempts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/events/{event_token}/attempts', toValue(params), keyArgs] as const
}

export function getV1EventsEventTokenAttemptsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.events>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.events>['attempts']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1EventsEventTokenAttemptsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .events(toValue(params))
        .attempts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1EventsEventTokenAttempts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.events>['attempts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.events>['attempts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.events>['attempts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.events>['attempts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EventsEventTokenAttemptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.events>['attempts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1EventsEventTokenAttemptsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .events(toValue(params))
          .attempts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1EventsEventTokenEventSubscriptionsEventSubscriptionTokenResendMutationKey() {
  return [
    'v1',
    '/v1/events/{event_token}/event_subscriptions/{event_subscription_token}/resend',
    'POST',
  ] as const
}

export function getPostV1EventsEventTokenEventSubscriptionsEventSubscriptionTokenResendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.events>['event_subscriptions']>['resend']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.events>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.events>['event_subscriptions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.events>['event_subscriptions']>['resend']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.events>['event_subscriptions']>['resend']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.events>['event_subscriptions']>['resend']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1EventsEventTokenEventSubscriptionsEventSubscriptionTokenResendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .events(toValue(params))
        .event_subscriptions(toValue(params2))
        .resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EventsEventTokenEventSubscriptionsEventSubscriptionTokenResend<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.events>['event_subscriptions']>['resend']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.events>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.events>['event_subscriptions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.events>['event_subscriptions']
                >['resend']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.events>['event_subscriptions']
              >['resend']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.events>['event_subscriptions']
              >['resend']['post']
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
    getPostV1EventsEventTokenEventSubscriptionsEventSubscriptionTokenResendMutationOptions<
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

export function getPostV1BlockchainRecipientsMutationKey() {
  return ['v1', '/v1/blockchain_recipients', 'POST'] as const
}

export function getPostV1BlockchainRecipientsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.blockchain_recipients.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.blockchain_recipients.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.blockchain_recipients.post>[0]
      options?: Parameters<typeof client.v1.blockchain_recipients.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BlockchainRecipientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.blockchain_recipients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BlockchainRecipients<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.blockchain_recipients.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.blockchain_recipients.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.blockchain_recipients.post>[0]
            options?: Parameters<typeof client.v1.blockchain_recipients.post>[1]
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
  const mutationDefaults = getPostV1BlockchainRecipientsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BlockchainRecipientsBlockchainRecipientTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.blockchain_recipients>[0]>,
) {
  return ['v1', '/v1/blockchain_recipients/{blockchain_recipient_token}', toValue(params)] as const
}

export function getV1BlockchainRecipientsBlockchainRecipientTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.blockchain_recipients>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.blockchain_recipients>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BlockchainRecipientsBlockchainRecipientTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .blockchain_recipients(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BlockchainRecipientsBlockchainRecipientToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.blockchain_recipients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.blockchain_recipients>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.blockchain_recipients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.blockchain_recipients>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.blockchain_recipients>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BlockchainRecipientsBlockchainRecipientTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.blockchain_recipients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BlockchainRecipientsBlockchainRecipientTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .blockchain_recipients(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ExternalBankAccountsQueryKey(
  options?: Parameters<typeof client.v1.external_bank_accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/external_bank_accounts', keyArgs] as const
}

export function getV1ExternalBankAccountsQueryOptions(
  options?: Parameters<typeof client.v1.external_bank_accounts.get>[0],
) {
  return {
    queryKey: getV1ExternalBankAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.external_bank_accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ExternalBankAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.external_bank_accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.external_bank_accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.external_bank_accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.external_bank_accounts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ExternalBankAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.external_bank_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ExternalBankAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.external_bank_accounts.get({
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

export function getPostV1ExternalBankAccountsMutationKey() {
  return ['v1', '/v1/external_bank_accounts', 'POST'] as const
}

export function getPostV1ExternalBankAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.external_bank_accounts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.external_bank_accounts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.external_bank_accounts.post>[0]
      options?: Parameters<typeof client.v1.external_bank_accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ExternalBankAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.external_bank_accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ExternalBankAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.external_bank_accounts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.external_bank_accounts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.external_bank_accounts.post>[0]
            options?: Parameters<typeof client.v1.external_bank_accounts.post>[1]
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
  const mutationDefaults = getPostV1ExternalBankAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ExternalBankAccountsExternalBankAccountTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.external_bank_accounts>[0]>,
) {
  return [
    'v1',
    '/v1/external_bank_accounts/{external_bank_account_token}',
    toValue(params),
  ] as const
}

export function getV1ExternalBankAccountsExternalBankAccountTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.external_bank_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ExternalBankAccountsExternalBankAccountTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .external_bank_accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ExternalBankAccountsExternalBankAccountToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.external_bank_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ExternalBankAccountsExternalBankAccountTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ExternalBankAccountsExternalBankAccountTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .external_bank_accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1ExternalBankAccountsExternalBankAccountTokenMutationKey() {
  return ['v1', '/v1/external_bank_accounts/{external_bank_account_token}', 'PATCH'] as const
}

export function getPatchV1ExternalBankAccountsExternalBankAccountTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.external_bank_accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ExternalBankAccountsExternalBankAccountTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .external_bank_accounts(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1ExternalBankAccountsExternalBankAccountToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.external_bank_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['patch']>[1]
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
  const mutationDefaults = getPatchV1ExternalBankAccountsExternalBankAccountTokenMutationOptions<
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

export function getPostV1ExternalBankAccountsExternalBankAccountTokenMicroDepositsMutationKey() {
  return [
    'v1',
    '/v1/external_bank_accounts/{external_bank_account_token}/micro_deposits',
    'POST',
  ] as const
}

export function getPostV1ExternalBankAccountsExternalBankAccountTokenMicroDepositsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['micro_deposits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.external_bank_accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['micro_deposits']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.external_bank_accounts>['micro_deposits']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.external_bank_accounts>['micro_deposits']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ExternalBankAccountsExternalBankAccountTokenMicroDepositsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .external_bank_accounts(toValue(params))
        .micro_deposits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ExternalBankAccountsExternalBankAccountTokenMicroDeposits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['micro_deposits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.external_bank_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.external_bank_accounts>['micro_deposits']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['micro_deposits']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['micro_deposits']['post']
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
    getPostV1ExternalBankAccountsExternalBankAccountTokenMicroDepositsMutationOptions<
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

export function getPostV1ExternalBankAccountsExternalBankAccountTokenPauseMutationKey() {
  return ['v1', '/v1/external_bank_accounts/{external_bank_account_token}/pause', 'POST'] as const
}

export function getPostV1ExternalBankAccountsExternalBankAccountTokenPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.external_bank_accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['pause']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['pause']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['pause']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ExternalBankAccountsExternalBankAccountTokenPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .external_bank_accounts(toValue(params))
        .pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ExternalBankAccountsExternalBankAccountTokenPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.external_bank_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['pause']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['pause']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['pause']['post']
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
    getPostV1ExternalBankAccountsExternalBankAccountTokenPauseMutationOptions<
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

export function getPostV1ExternalBankAccountsExternalBankAccountTokenRetryMicroDepositsMutationKey() {
  return [
    'v1',
    '/v1/external_bank_accounts/{external_bank_account_token}/retry_micro_deposits',
    'POST',
  ] as const
}

export function getPostV1ExternalBankAccountsExternalBankAccountTokenRetryMicroDepositsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.external_bank_accounts>['retry_micro_deposits']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.external_bank_accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.external_bank_accounts>['retry_micro_deposits']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.external_bank_accounts>['retry_micro_deposits']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.external_bank_accounts>['retry_micro_deposits']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1ExternalBankAccountsExternalBankAccountTokenRetryMicroDepositsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .external_bank_accounts(toValue(params))
        .retry_micro_deposits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ExternalBankAccountsExternalBankAccountTokenRetryMicroDeposits<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.external_bank_accounts>['retry_micro_deposits']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.external_bank_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.external_bank_accounts>['retry_micro_deposits']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['retry_micro_deposits']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['retry_micro_deposits']['post']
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
    getPostV1ExternalBankAccountsExternalBankAccountTokenRetryMicroDepositsMutationOptions<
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

export function getPostV1ExternalBankAccountsExternalBankAccountTokenRetryPrenoteMutationKey() {
  return [
    'v1',
    '/v1/external_bank_accounts/{external_bank_account_token}/retry_prenote',
    'POST',
  ] as const
}

export function getPostV1ExternalBankAccountsExternalBankAccountTokenRetryPrenoteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['retry_prenote']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.external_bank_accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['retry_prenote']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.external_bank_accounts>['retry_prenote']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.external_bank_accounts>['retry_prenote']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ExternalBankAccountsExternalBankAccountTokenRetryPrenoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .external_bank_accounts(toValue(params))
        .retry_prenote.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ExternalBankAccountsExternalBankAccountTokenRetryPrenote<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['retry_prenote']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.external_bank_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.external_bank_accounts>['retry_prenote']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['retry_prenote']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['retry_prenote']['post']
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
    getPostV1ExternalBankAccountsExternalBankAccountTokenRetryPrenoteMutationOptions<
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

export function getPostV1ExternalBankAccountsExternalBankAccountTokenSetVerificationMethodMutationKey() {
  return [
    'v1',
    '/v1/external_bank_accounts/{external_bank_account_token}/set_verification_method',
    'POST',
  ] as const
}

export function getPostV1ExternalBankAccountsExternalBankAccountTokenSetVerificationMethodMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.external_bank_accounts>['set_verification_method']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.external_bank_accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.external_bank_accounts>['set_verification_method']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.external_bank_accounts>['set_verification_method']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.external_bank_accounts>['set_verification_method']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1ExternalBankAccountsExternalBankAccountTokenSetVerificationMethodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .external_bank_accounts(toValue(params))
        .set_verification_method.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ExternalBankAccountsExternalBankAccountTokenSetVerificationMethod<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.external_bank_accounts>['set_verification_method']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.external_bank_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.external_bank_accounts
                >['set_verification_method']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['set_verification_method']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['set_verification_method']['post']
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
    getPostV1ExternalBankAccountsExternalBankAccountTokenSetVerificationMethodMutationOptions<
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

export function getPostV1ExternalBankAccountsExternalBankAccountTokenUnpauseMutationKey() {
  return ['v1', '/v1/external_bank_accounts/{external_bank_account_token}/unpause', 'POST'] as const
}

export function getPostV1ExternalBankAccountsExternalBankAccountTokenUnpauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['unpause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.external_bank_accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['unpause']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['unpause']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.external_bank_accounts>['unpause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ExternalBankAccountsExternalBankAccountTokenUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .external_bank_accounts(toValue(params))
        .unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ExternalBankAccountsExternalBankAccountTokenUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['unpause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.external_bank_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['unpause']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['unpause']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['unpause']['post']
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
    getPostV1ExternalBankAccountsExternalBankAccountTokenUnpauseMutationOptions<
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

export function getV1CreditProductsCreditProductTokenExtendedCreditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.credit_products>[0]>,
) {
  return [
    'v1',
    '/v1/credit_products/{credit_product_token}/extended_credit',
    toValue(params),
  ] as const
}

export function getV1CreditProductsCreditProductTokenExtendedCreditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.credit_products>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.credit_products>['extended_credit']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CreditProductsCreditProductTokenExtendedCreditQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .credit_products(toValue(params))
        .extended_credit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CreditProductsCreditProductTokenExtendedCredit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.credit_products>['extended_credit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.credit_products>['extended_credit']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.credit_products>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.credit_products>['extended_credit']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.credit_products>['extended_credit']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CreditProductsCreditProductTokenExtendedCreditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.credit_products>['extended_credit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CreditProductsCreditProductTokenExtendedCreditQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .credit_products(toValue(params))
          .extended_credit.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1CreditProductsCreditProductTokenPrimeRatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.credit_products>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.credit_products>['prime_rates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/credit_products/{credit_product_token}/prime_rates',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1CreditProductsCreditProductTokenPrimeRatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.credit_products>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.credit_products>['prime_rates']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1CreditProductsCreditProductTokenPrimeRatesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .credit_products(toValue(params))
        .prime_rates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CreditProductsCreditProductTokenPrimeRates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.credit_products>['prime_rates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.credit_products>['prime_rates']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.credit_products>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.credit_products>['prime_rates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.credit_products>['prime_rates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CreditProductsCreditProductTokenPrimeRatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.credit_products>['prime_rates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1CreditProductsCreditProductTokenPrimeRatesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .credit_products(toValue(params))
          .prime_rates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1CreditProductsCreditProductTokenPrimeRatesMutationKey() {
  return ['v1', '/v1/credit_products/{credit_product_token}/prime_rates', 'POST'] as const
}

export function getPostV1CreditProductsCreditProductTokenPrimeRatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.credit_products>['prime_rates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.credit_products>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.credit_products>['prime_rates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.credit_products>['prime_rates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.credit_products>['prime_rates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CreditProductsCreditProductTokenPrimeRatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .credit_products(toValue(params))
        .prime_rates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CreditProductsCreditProductTokenPrimeRates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.credit_products>['prime_rates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.credit_products>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.credit_products>['prime_rates']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.credit_products>['prime_rates']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.credit_products>['prime_rates']['post']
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
  const mutationDefaults = getPostV1CreditProductsCreditProductTokenPrimeRatesMutationOptions<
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

export function getV1FinancialAccountsQueryKey(
  options?: Parameters<typeof client.v1.financial_accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/financial_accounts', keyArgs] as const
}

export function getV1FinancialAccountsQueryOptions(
  options?: Parameters<typeof client.v1.financial_accounts.get>[0],
) {
  return {
    queryKey: getV1FinancialAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.financial_accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.financial_accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.financial_accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.financial_accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.financial_accounts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FinancialAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.financial_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1FinancialAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.financial_accounts.get({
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

export function getPostV1FinancialAccountsMutationKey() {
  return ['v1', '/v1/financial_accounts', 'POST'] as const
}

export function getPostV1FinancialAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.financial_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.financial_accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.financial_accounts.post>[0]
      options?: Parameters<typeof client.v1.financial_accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FinancialAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.financial_accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FinancialAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.financial_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.financial_accounts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.financial_accounts.post>[0]
            options?: Parameters<typeof client.v1.financial_accounts.post>[1]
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
  const mutationDefaults = getPostV1FinancialAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1FinancialAccountsFinancialAccountTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
) {
  return ['v1', '/v1/financial_accounts/{financial_account_token}', toValue(params)] as const
}

export function getV1FinancialAccountsFinancialAccountTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FinancialAccountsFinancialAccountTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FinancialAccountsFinancialAccountTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FinancialAccountsFinancialAccountTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1FinancialAccountsFinancialAccountTokenMutationKey() {
  return ['v1', '/v1/financial_accounts/{financial_account_token}', 'PATCH'] as const
}

export function getPatchV1FinancialAccountsFinancialAccountTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.financial_accounts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1FinancialAccountsFinancialAccountTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1FinancialAccountsFinancialAccountToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.financial_accounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['patch']>[1]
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
  const mutationDefaults = getPatchV1FinancialAccountsFinancialAccountTokenMutationOptions<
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

export function getV1FinancialAccountsFinancialAccountTokenBalancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['balances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/balances',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1FinancialAccountsFinancialAccountTokenBalancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['balances']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinancialAccountsFinancialAccountTokenBalancesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .balances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountTokenBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['balances']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['balances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['balances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FinancialAccountsFinancialAccountTokenBalancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinancialAccountsFinancialAccountTokenBalancesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .balances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FinancialAccountsFinancialAccountTokenOpenToBuyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
) {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/open_to_buy',
    toValue(params),
  ] as const
}

export function getV1FinancialAccountsFinancialAccountTokenOpenToBuyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['open_to_buy']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FinancialAccountsFinancialAccountTokenOpenToBuyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .open_to_buy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountTokenOpenToBuy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['open_to_buy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['open_to_buy']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.financial_accounts>['open_to_buy']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.financial_accounts>['open_to_buy']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FinancialAccountsFinancialAccountTokenOpenToBuyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['open_to_buy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinancialAccountsFinancialAccountTokenOpenToBuyQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .open_to_buy.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FinancialAccountsFinancialAccountTokenCreditConfigurationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
) {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/credit_configuration',
    toValue(params),
  ] as const
}

export function getV1FinancialAccountsFinancialAccountTokenCreditConfigurationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinancialAccountsFinancialAccountTokenCreditConfigurationQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .credit_configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountTokenCreditConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FinancialAccountsFinancialAccountTokenCreditConfigurationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinancialAccountsFinancialAccountTokenCreditConfigurationQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .credit_configuration.get({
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

export function getPatchV1FinancialAccountsFinancialAccountTokenCreditConfigurationMutationKey() {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/credit_configuration',
    'PATCH',
  ] as const
}

export function getPatchV1FinancialAccountsFinancialAccountTokenCreditConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1FinancialAccountsFinancialAccountTokenCreditConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .credit_configuration.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1FinancialAccountsFinancialAccountTokenCreditConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['patch']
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
    getPatchV1FinancialAccountsFinancialAccountTokenCreditConfigurationMutationOptions<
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

export function getV1FinancialAccountsFinancialAccountTokenFinancialTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.financial_accounts>['financial_transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/financial_transactions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1FinancialAccountsFinancialAccountTokenFinancialTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.financial_accounts>['financial_transactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinancialAccountsFinancialAccountTokenFinancialTransactionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .financial_transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountTokenFinancialTransactions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['financial_transactions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['financial_transactions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.financial_accounts>['financial_transactions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.financial_accounts>['financial_transactions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1FinancialAccountsFinancialAccountTokenFinancialTransactionsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.financial_accounts>['financial_transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinancialAccountsFinancialAccountTokenFinancialTransactionsQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .financial_transactions.get({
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

export function getV1FinancialAccountsFinancialAccountTokenFinancialTransactionsFinancialTransactionTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['financial_transactions']>[0]
  >,
) {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/financial_transactions/{financial_transaction_token}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1FinancialAccountsFinancialAccountTokenFinancialTransactionsFinancialTransactionTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['financial_transactions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.financial_accounts>['financial_transactions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinancialAccountsFinancialAccountTokenFinancialTransactionsFinancialTransactionTokenQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .financial_transactions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountTokenFinancialTransactionsFinancialTransactionToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.financial_accounts>['financial_transactions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.financial_accounts>['financial_transactions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['financial_transactions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.financial_accounts>['financial_transactions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.financial_accounts>['financial_transactions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1FinancialAccountsFinancialAccountTokenFinancialTransactionsFinancialTransactionTokenQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['financial_transactions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinancialAccountsFinancialAccountTokenFinancialTransactionsFinancialTransactionTokenQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .financial_transactions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1FinancialAccountsFinancialAccountTokenRegisterAccountNumberMutationKey() {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/register_account_number',
    'POST',
  ] as const
}

export function getPostV1FinancialAccountsFinancialAccountTokenRegisterAccountNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['register_account_number']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.financial_accounts>['register_account_number']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.financial_accounts>['register_account_number']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.financial_accounts>['register_account_number']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FinancialAccountsFinancialAccountTokenRegisterAccountNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .register_account_number.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FinancialAccountsFinancialAccountTokenRegisterAccountNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['register_account_number']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.financial_accounts>['register_account_number']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.financial_accounts>['register_account_number']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.financial_accounts>['register_account_number']['post']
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
    getPostV1FinancialAccountsFinancialAccountTokenRegisterAccountNumberMutationOptions<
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

export function getV1FinancialAccountsFinancialAccountTokenHoldsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['holds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/holds',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1FinancialAccountsFinancialAccountTokenHoldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['holds']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinancialAccountsFinancialAccountTokenHoldsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .holds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountTokenHolds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['holds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['holds']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['holds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['holds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FinancialAccountsFinancialAccountTokenHoldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['holds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinancialAccountsFinancialAccountTokenHoldsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .holds.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1FinancialAccountsFinancialAccountTokenHoldsMutationKey() {
  return ['v1', '/v1/financial_accounts/{financial_account_token}/holds', 'POST'] as const
}

export function getPostV1FinancialAccountsFinancialAccountTokenHoldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['holds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['holds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.financial_accounts>['holds']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['holds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FinancialAccountsFinancialAccountTokenHoldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .holds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FinancialAccountsFinancialAccountTokenHolds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['holds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['holds']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.financial_accounts>['holds']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.financial_accounts>['holds']['post']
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
  const mutationDefaults = getPostV1FinancialAccountsFinancialAccountTokenHoldsMutationOptions<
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

export function getV1HoldsHoldTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.holds>[0]>,
) {
  return ['v1', '/v1/holds/{hold_token}', toValue(params)] as const
}

export function getV1HoldsHoldTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.holds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.holds>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1HoldsHoldTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .holds(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1HoldsHoldToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.holds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.holds>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.holds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.holds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.holds>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1HoldsHoldTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.holds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1HoldsHoldTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .holds(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1HoldsHoldTokenVoidMutationKey() {
  return ['v1', '/v1/holds/{hold_token}/void', 'POST'] as const
}

export function getPostV1HoldsHoldTokenVoidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.holds>['void']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.holds>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.holds>['void']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.holds>['void']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.holds>['void']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HoldsHoldTokenVoidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.holds(toValue(params)).void.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HoldsHoldTokenVoid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.holds>['void']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.holds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.holds>['void']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.holds>['void']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.holds>['void']['post']>[1]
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
  const mutationDefaults = getPostV1HoldsHoldTokenVoidMutationOptions<TError, TOnMutateResult>(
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

export function getV1FinancialAccountsFinancialAccountTokenStatementsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['statements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/statements',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1FinancialAccountsFinancialAccountTokenStatementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['statements']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinancialAccountsFinancialAccountTokenStatementsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .statements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountTokenStatements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FinancialAccountsFinancialAccountTokenStatementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['statements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinancialAccountsFinancialAccountTokenStatementsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .statements.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['statements']>[0]
  >,
) {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/statements/{statement_token}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['statements']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .statements(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountTokenStatementsStatementToken<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['statements']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .statements(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenLineItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['statements']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['line_items']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/statements/{statement_token}/line_items',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenLineItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['statements']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['line_items']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenLineItemsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .statements(toValue(params2))
        .line_items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenLineItems<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.financial_accounts>['statements']
        >['line_items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.financial_accounts>['statements']
        >['line_items']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['statements']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.financial_accounts>['statements']
                >['line_items']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.financial_accounts>['statements']
                >['line_items']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenLineItemsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['line_items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenLineItemsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .statements(toValue(params2))
          .line_items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FinancialAccountsFinancialAccountTokenLoanTapesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/loan_tapes',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1FinancialAccountsFinancialAccountTokenLoanTapesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinancialAccountsFinancialAccountTokenLoanTapesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .loan_tapes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountTokenLoanTapes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FinancialAccountsFinancialAccountTokenLoanTapesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinancialAccountsFinancialAccountTokenLoanTapesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .loan_tapes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FinancialAccountsFinancialAccountTokenLoanTapesLoanTapeTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>[0]
  >,
) {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/loan_tapes/{loan_tape_token}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1FinancialAccountsFinancialAccountTokenLoanTapesLoanTapeTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinancialAccountsFinancialAccountTokenLoanTapesLoanTapeTokenQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .loan_tapes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountTokenLoanTapesLoanTapeToken<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1FinancialAccountsFinancialAccountTokenLoanTapesLoanTapeTokenQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinancialAccountsFinancialAccountTokenLoanTapesLoanTapeTokenQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .loan_tapes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FinancialAccountsFinancialAccountTokenLoanTapeConfigurationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
) {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/loan_tape_configuration',
    toValue(params),
  ] as const
}

export function getV1FinancialAccountsFinancialAccountTokenLoanTapeConfigurationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.financial_accounts>['loan_tape_configuration']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinancialAccountsFinancialAccountTokenLoanTapeConfigurationQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .loan_tape_configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountTokenLoanTapeConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tape_configuration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tape_configuration']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.financial_accounts>['loan_tape_configuration']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.financial_accounts>['loan_tape_configuration']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1FinancialAccountsFinancialAccountTokenLoanTapeConfigurationQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.financial_accounts>['loan_tape_configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinancialAccountsFinancialAccountTokenLoanTapeConfigurationQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .loan_tape_configuration.get({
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

export function getV1FinancialAccountsFinancialAccountTokenInstallmentPlansQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.financial_accounts>['installment_plans']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/installment_plans',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1FinancialAccountsFinancialAccountTokenInstallmentPlansQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.financial_accounts>['installment_plans']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinancialAccountsFinancialAccountTokenInstallmentPlansQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .installment_plans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountTokenInstallmentPlans<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.financial_accounts>['installment_plans']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.financial_accounts>['installment_plans']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FinancialAccountsFinancialAccountTokenInstallmentPlansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.financial_accounts>['installment_plans']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinancialAccountsFinancialAccountTokenInstallmentPlansQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .installment_plans.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>[0]
  >,
) {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/installment_plans/{installment_plan_token}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .installment_plans(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.financial_accounts>['installment_plans']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.financial_accounts>['installment_plans']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .installment_plans(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.financial_accounts>['installment_plans']
    >['statements']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/installment_plans/{installment_plan_token}/statements',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.financial_accounts>['installment_plans']
    >['statements']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .installment_plans(toValue(params2))
        .statements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatements<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.financial_accounts>['installment_plans']
        >['statements']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.financial_accounts>['installment_plans']
        >['statements']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.financial_accounts>['installment_plans']
                >['statements']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.financial_accounts>['installment_plans']
                >['statements']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.financial_accounts>['installment_plans']
      >['statements']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .installment_plans(toValue(params2))
          .statements.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsStatementTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['statements']
    >[0]
  >,
) {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/installment_plans/{installment_plan_token}/statements/{statement_token}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsStatementTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['statements']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['statements']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsStatementTokenQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .installment_plans(toValue(params2))
        .statements(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsStatementToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['installment_plans']
          >['statements']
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
            ReturnType<typeof client.v1.financial_accounts>['installment_plans']
          >['statements']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['statements']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v1.financial_accounts>['installment_plans']
                  >['statements']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v1.financial_accounts>['installment_plans']
                  >['statements']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsStatementTokenQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.financial_accounts>['installment_plans']
        >['statements']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsStatementTokenQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .installment_plans(toValue(params2))
          .statements(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FinancialAccountsFinancialAccountTokenInterestTierScheduleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/interest_tier_schedule',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1FinancialAccountsFinancialAccountTokenInterestTierScheduleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinancialAccountsFinancialAccountTokenInterestTierScheduleQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .interest_tier_schedule.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountTokenInterestTierSchedule<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FinancialAccountsFinancialAccountTokenInterestTierScheduleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinancialAccountsFinancialAccountTokenInterestTierScheduleQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .interest_tier_schedule.get({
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

export function getPostV1FinancialAccountsFinancialAccountTokenInterestTierScheduleMutationKey() {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/interest_tier_schedule',
    'POST',
  ] as const
}

export function getPostV1FinancialAccountsFinancialAccountTokenInterestTierScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FinancialAccountsFinancialAccountTokenInterestTierScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .interest_tier_schedule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FinancialAccountsFinancialAccountTokenInterestTierSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['post']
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
    getPostV1FinancialAccountsFinancialAccountTokenInterestTierScheduleMutationOptions<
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

export function getV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>[0]
  >,
) {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/interest_tier_schedule/{effective_date}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .interest_tier_schedule(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDate<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .financial_accounts(toValue(params))
          .interest_tier_schedule(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateMutationKey() {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/interest_tier_schedule/{effective_date}',
    'PUT',
  ] as const
}

export function getPutV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .interest_tier_schedule(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']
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
    getPutV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateMutationOptions<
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

export function getDeleteV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateMutationKey() {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/interest_tier_schedule/{effective_date}',
    'DELETE',
  ] as const
}

export function getDeleteV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .interest_tier_schedule(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']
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
    getDeleteV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateMutationOptions<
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

export function getPostV1FinancialAccountsFinancialAccountTokenUpdateStatusMutationKey() {
  return ['v1', '/v1/financial_accounts/{financial_account_token}/update_status', 'POST'] as const
}

export function getPostV1FinancialAccountsFinancialAccountTokenUpdateStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['update_status']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['update_status']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.financial_accounts>['update_status']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.financial_accounts>['update_status']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FinancialAccountsFinancialAccountTokenUpdateStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .financial_accounts(toValue(params))
        .update_status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FinancialAccountsFinancialAccountTokenUpdateStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['update_status']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.financial_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.financial_accounts>['update_status']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.financial_accounts>['update_status']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.financial_accounts>['update_status']['post']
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
    getPostV1FinancialAccountsFinancialAccountTokenUpdateStatusMutationOptions<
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

export function getV1AccountActivityQueryKey(
  options?: Parameters<typeof client.v1.account_activity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/account_activity', keyArgs] as const
}

export function getV1AccountActivityQueryOptions(
  options?: Parameters<typeof client.v1.account_activity.get>[0],
) {
  return {
    queryKey: getV1AccountActivityQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.account_activity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountActivity<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account_activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account_activity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.account_activity.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.account_activity.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountActivityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.account_activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AccountActivityQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.account_activity.get({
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

export function getV1AccountActivityTransactionTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.account_activity>[0]>,
) {
  return ['v1', '/v1/account_activity/{transaction_token}', toValue(params)] as const
}

export function getV1AccountActivityTransactionTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.account_activity>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.account_activity>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountActivityTransactionTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .account_activity(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountActivityTransactionToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_activity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_activity>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.account_activity>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.account_activity>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.account_activity>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountActivityTransactionTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.account_activity>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountActivityTransactionTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .account_activity(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1PaymentsQueryKey(options?: Parameters<typeof client.v1.payments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/payments', keyArgs] as const
}

export function getV1PaymentsQueryOptions(options?: Parameters<typeof client.v1.payments.get>[0]) {
  return {
    queryKey: getV1PaymentsQueryKey(options),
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
      queryKey: getV1PaymentsQueryKey(clientOptions),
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

export function getPostV1PaymentsStablecoinMutationKey() {
  return ['v1', '/v1/payments/stablecoin', 'POST'] as const
}

export function getPostV1PaymentsStablecoinMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.stablecoin.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.payments.stablecoin.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.payments.stablecoin.post>[0]
      options?: Parameters<typeof client.v1.payments.stablecoin.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentsStablecoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payments.stablecoin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PaymentsStablecoin<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.stablecoin.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.payments.stablecoin.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.payments.stablecoin.post>[0]
            options?: Parameters<typeof client.v1.payments.stablecoin.post>[1]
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
  const mutationDefaults = getPostV1PaymentsStablecoinMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PaymentsPaymentTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.payments>[0]>,
) {
  return ['v1', '/v1/payments/{payment_token}', toValue(params)] as const
}

export function getV1PaymentsPaymentTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.payments>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PaymentsPaymentTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .payments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PaymentsPaymentToken<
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
          ReturnType<typeof getV1PaymentsPaymentTokenQueryKey>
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
      queryKey: computed(() => getV1PaymentsPaymentTokenQueryKey(params)),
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

export function getPostV1PaymentsPaymentTokenRetryMutationKey() {
  return ['v1', '/v1/payments/{payment_token}/retry', 'POST'] as const
}

export function getPostV1PaymentsPaymentTokenRetryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payments>['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.payments>['retry']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.payments>['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentsPaymentTokenRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payments(toValue(params)).retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PaymentsPaymentTokenRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['retry']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.v1.payments>['retry']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.payments>['retry']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.payments>['retry']['post']>[1]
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
  const mutationDefaults = getPostV1PaymentsPaymentTokenRetryMutationOptions<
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

export function getPostV1PaymentsPaymentTokenReturnMutationKey() {
  return ['v1', '/v1/payments/{payment_token}/return', 'POST'] as const
}

export function getPostV1PaymentsPaymentTokenReturnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['return']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payments>['return']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.payments>['return']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.payments>['return']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentsPaymentTokenReturnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payments(toValue(params)).return.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PaymentsPaymentTokenReturn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['return']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.v1.payments>['return']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.payments>['return']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.payments>['return']['post']>[1]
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
  const mutationDefaults = getPostV1PaymentsPaymentTokenReturnMutationOptions<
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

export function getV1ReportsSettlementDetailsReportDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reports.settlement.details>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.reports.settlement.details>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reports/settlement/details/{report_date}', toValue(params), keyArgs] as const
}

export function getV1ReportsSettlementDetailsReportDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reports.settlement.details>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.reports.settlement.details>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ReportsSettlementDetailsReportDateQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.reports.settlement
        .details(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ReportsSettlementDetailsReportDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.details>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reports.settlement.details>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.details>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ReportsSettlementDetailsReportDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.reports.settlement.details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ReportsSettlementDetailsReportDateQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.reports.settlement
          .details(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ReportsSettlementSummaryReportDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reports.settlement.summary>[0]>,
) {
  return ['v1', '/v1/reports/settlement/summary/{report_date}', toValue(params)] as const
}

export function getV1ReportsSettlementSummaryReportDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reports.settlement.summary>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.reports.settlement.summary>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ReportsSettlementSummaryReportDateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.reports.settlement
        .summary(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ReportsSettlementSummaryReportDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.summary>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.summary>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reports.settlement.summary>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.summary>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.summary>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ReportsSettlementSummaryReportDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.reports.settlement.summary>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ReportsSettlementSummaryReportDateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.reports.settlement
          .summary(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ReportsSettlementNetworkTotalsQueryKey(
  options?: Parameters<typeof client.v1.reports.settlement.network_totals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reports/settlement/network_totals', keyArgs] as const
}

export function getV1ReportsSettlementNetworkTotalsQueryOptions(
  options?: Parameters<typeof client.v1.reports.settlement.network_totals.get>[0],
) {
  return {
    queryKey: getV1ReportsSettlementNetworkTotalsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.reports.settlement.network_totals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ReportsSettlementNetworkTotals<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.reports.settlement.network_totals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.reports.settlement.network_totals.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.reports.settlement.network_totals.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.reports.settlement.network_totals.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ReportsSettlementNetworkTotalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reports.settlement.network_totals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ReportsSettlementNetworkTotalsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.reports.settlement.network_totals.get({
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

export function getV1ReportsSettlementNetworkTotalsTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reports.settlement.network_totals>[0]>,
) {
  return ['v1', '/v1/reports/settlement/network_totals/{token}', toValue(params)] as const
}

export function getV1ReportsSettlementNetworkTotalsTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reports.settlement.network_totals>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.reports.settlement.network_totals>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ReportsSettlementNetworkTotalsTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.reports.settlement
        .network_totals(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ReportsSettlementNetworkTotalsToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.network_totals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.reports.settlement.network_totals>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reports.settlement.network_totals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.reports.settlement.network_totals>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.reports.settlement.network_totals>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ReportsSettlementNetworkTotalsTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.reports.settlement.network_totals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ReportsSettlementNetworkTotalsTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.reports.settlement
          .network_totals(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ResponderEndpointsQueryKey(
  options: Parameters<typeof client.v1.responder_endpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/responder_endpoints', keyArgs] as const
}

export function getV1ResponderEndpointsQueryOptions(
  options: Parameters<typeof client.v1.responder_endpoints.get>[0],
) {
  return {
    queryKey: getV1ResponderEndpointsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.responder_endpoints.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ResponderEndpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.responder_endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.responder_endpoints.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.responder_endpoints.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.responder_endpoints.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ResponderEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.responder_endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ResponderEndpointsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.responder_endpoints.get({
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

export function getPostV1ResponderEndpointsMutationKey() {
  return ['v1', '/v1/responder_endpoints', 'POST'] as const
}

export function getPostV1ResponderEndpointsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.responder_endpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.responder_endpoints.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.responder_endpoints.post>[0]
      options?: Parameters<typeof client.v1.responder_endpoints.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ResponderEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.responder_endpoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ResponderEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.responder_endpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.responder_endpoints.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.responder_endpoints.post>[0]
            options?: Parameters<typeof client.v1.responder_endpoints.post>[1]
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
  const mutationDefaults = getPostV1ResponderEndpointsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1ResponderEndpointsMutationKey() {
  return ['v1', '/v1/responder_endpoints', 'DELETE'] as const
}

export function getDeleteV1ResponderEndpointsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.responder_endpoints.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.responder_endpoints.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.responder_endpoints.delete>[0]
      options: Parameters<typeof client.v1.responder_endpoints.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ResponderEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.responder_endpoints.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ResponderEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.responder_endpoints.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.responder_endpoints.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.responder_endpoints.delete>[0]
            options: Parameters<typeof client.v1.responder_endpoints.delete>[1]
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
  const mutationDefaults = getDeleteV1ResponderEndpointsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1IpRangesQueryKey() {
  return ['v1', '/v1/ip_ranges'] as const
}

export function getV1IpRangesQueryOptions(options?: Parameters<typeof client.v1.ip_ranges.get>[0]) {
  return {
    queryKey: getV1IpRangesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.ip_ranges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1IpRanges<
  TData = Extract<Awaited<ReturnType<typeof client.v1.ip_ranges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ip_ranges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.ip_ranges.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.ip_ranges.get>>, { error: null }>['data'],
          ReturnType<typeof getV1IpRangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.ip_ranges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1IpRangesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.ip_ranges.get({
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

export function getPostV1SimulateAuthorizationAdviceMutationKey() {
  return ['v1', '/v1/simulate/authorization_advice', 'POST'] as const
}

export function getPostV1SimulateAuthorizationAdviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.authorization_advice.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.simulate.authorization_advice.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.simulate.authorization_advice.post>[0]
      options?: Parameters<typeof client.v1.simulate.authorization_advice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SimulateAuthorizationAdviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.simulate.authorization_advice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SimulateAuthorizationAdvice<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.authorization_advice.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.simulate.authorization_advice.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.simulate.authorization_advice.post>[0]
            options?: Parameters<typeof client.v1.simulate.authorization_advice.post>[1]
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
  const mutationDefaults = getPostV1SimulateAuthorizationAdviceMutationOptions<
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

export function getPostV1SimulateAuthorizeMutationKey() {
  return ['v1', '/v1/simulate/authorize', 'POST'] as const
}

export function getPostV1SimulateAuthorizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.simulate.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.simulate.authorize.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.simulate.authorize.post>[0]
      options?: Parameters<typeof client.v1.simulate.authorize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SimulateAuthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.simulate.authorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SimulateAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.simulate.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.simulate.authorize.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.simulate.authorize.post>[0]
            options?: Parameters<typeof client.v1.simulate.authorize.post>[1]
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
  const mutationDefaults = getPostV1SimulateAuthorizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SimulateClearingMutationKey() {
  return ['v1', '/v1/simulate/clearing', 'POST'] as const
}

export function getPostV1SimulateClearingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.simulate.clearing.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.simulate.clearing.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.simulate.clearing.post>[0]
      options?: Parameters<typeof client.v1.simulate.clearing.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SimulateClearingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.simulate.clearing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SimulateClearing<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.simulate.clearing.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.simulate.clearing.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.simulate.clearing.post>[0]
            options?: Parameters<typeof client.v1.simulate.clearing.post>[1]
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
  const mutationDefaults = getPostV1SimulateClearingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SimulateCreditAuthorizationAdviceMutationKey() {
  return ['v1', '/v1/simulate/credit_authorization_advice', 'POST'] as const
}

export function getPostV1SimulateCreditAuthorizationAdviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.credit_authorization_advice.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.simulate.credit_authorization_advice.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.simulate.credit_authorization_advice.post>[0]
      options?: Parameters<typeof client.v1.simulate.credit_authorization_advice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SimulateCreditAuthorizationAdviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.simulate.credit_authorization_advice.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SimulateCreditAuthorizationAdvice<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.credit_authorization_advice.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.simulate.credit_authorization_advice.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.simulate.credit_authorization_advice.post>[0]
            options?: Parameters<typeof client.v1.simulate.credit_authorization_advice.post>[1]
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
  const mutationDefaults = getPostV1SimulateCreditAuthorizationAdviceMutationOptions<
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

export function getPostV1SimulateEventSubscriptionsEventSubscriptionTokenSendExampleMutationKey() {
  return [
    'v1',
    '/v1/simulate/event_subscriptions/{event_subscription_token}/send_example',
    'POST',
  ] as const
}

export function getPostV1SimulateEventSubscriptionsEventSubscriptionTokenSendExampleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.simulate.event_subscriptions>['send_example']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.simulate.event_subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.simulate.event_subscriptions>['send_example']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.simulate.event_subscriptions>['send_example']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.simulate.event_subscriptions>['send_example']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SimulateEventSubscriptionsEventSubscriptionTokenSendExampleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.simulate
        .event_subscriptions(toValue(params))
        .send_example.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SimulateEventSubscriptionsEventSubscriptionTokenSendExample<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.simulate.event_subscriptions>['send_example']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.simulate.event_subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.simulate.event_subscriptions>['send_example']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.simulate.event_subscriptions>['send_example']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.simulate.event_subscriptions>['send_example']['post']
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
    getPostV1SimulateEventSubscriptionsEventSubscriptionTokenSendExampleMutationOptions<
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

export function getPostV1SimulatePaymentsReceiptMutationKey() {
  return ['v1', '/v1/simulate/payments/receipt', 'POST'] as const
}

export function getPostV1SimulatePaymentsReceiptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.payments.receipt.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.simulate.payments.receipt.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.simulate.payments.receipt.post>[0]
      options?: Parameters<typeof client.v1.simulate.payments.receipt.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SimulatePaymentsReceiptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.simulate.payments.receipt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SimulatePaymentsReceipt<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.payments.receipt.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.simulate.payments.receipt.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.simulate.payments.receipt.post>[0]
            options?: Parameters<typeof client.v1.simulate.payments.receipt.post>[1]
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
  const mutationDefaults = getPostV1SimulatePaymentsReceiptMutationOptions<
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

export function getPostV1SimulatePaymentsReleaseMutationKey() {
  return ['v1', '/v1/simulate/payments/release', 'POST'] as const
}

export function getPostV1SimulatePaymentsReleaseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.payments.release.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.simulate.payments.release.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.simulate.payments.release.post>[0]
      options?: Parameters<typeof client.v1.simulate.payments.release.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SimulatePaymentsReleaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.simulate.payments.release.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SimulatePaymentsRelease<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.payments.release.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.simulate.payments.release.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.simulate.payments.release.post>[0]
            options?: Parameters<typeof client.v1.simulate.payments.release.post>[1]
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
  const mutationDefaults = getPostV1SimulatePaymentsReleaseMutationOptions<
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

export function getPostV1SimulatePaymentsReturnMutationKey() {
  return ['v1', '/v1/simulate/payments/return', 'POST'] as const
}

export function getPostV1SimulatePaymentsReturnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.payments.return.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.simulate.payments.return.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.simulate.payments.return.post>[0]
      options?: Parameters<typeof client.v1.simulate.payments.return.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SimulatePaymentsReturnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.simulate.payments.return.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SimulatePaymentsReturn<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.payments.return.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.simulate.payments.return.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.simulate.payments.return.post>[0]
            options?: Parameters<typeof client.v1.simulate.payments.return.post>[1]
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
  const mutationDefaults = getPostV1SimulatePaymentsReturnMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SimulatePaymentsPaymentTokenActionMutationKey() {
  return ['v1', '/v1/simulate/payments/{payment_token}/action', 'POST'] as const
}

export function getPostV1SimulatePaymentsPaymentTokenActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.simulate.payments>['action']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.simulate.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.simulate.payments>['action']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.simulate.payments>['action']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.simulate.payments>['action']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SimulatePaymentsPaymentTokenActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.simulate
        .payments(toValue(params))
        .action.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SimulatePaymentsPaymentTokenAction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.simulate.payments>['action']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.simulate.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.simulate.payments>['action']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.simulate.payments>['action']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.simulate.payments>['action']['post']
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
  const mutationDefaults = getPostV1SimulatePaymentsPaymentTokenActionMutationOptions<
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

export function getPostV1SimulateReturnMutationKey() {
  return ['v1', '/v1/simulate/return', 'POST'] as const
}

export function getPostV1SimulateReturnMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.simulate.return.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.simulate.return.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.simulate.return.post>[0]
      options?: Parameters<typeof client.v1.simulate.return.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SimulateReturnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.simulate.return.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SimulateReturn<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.simulate.return.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.simulate.return.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.simulate.return.post>[0]
            options?: Parameters<typeof client.v1.simulate.return.post>[1]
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
  const mutationDefaults = getPostV1SimulateReturnMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SimulateReturnReversalMutationKey() {
  return ['v1', '/v1/simulate/return_reversal', 'POST'] as const
}

export function getPostV1SimulateReturnReversalMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.return_reversal.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.simulate.return_reversal.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.simulate.return_reversal.post>[0]
      options?: Parameters<typeof client.v1.simulate.return_reversal.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SimulateReturnReversalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.simulate.return_reversal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SimulateReturnReversal<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.return_reversal.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.simulate.return_reversal.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.simulate.return_reversal.post>[0]
            options?: Parameters<typeof client.v1.simulate.return_reversal.post>[1]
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
  const mutationDefaults = getPostV1SimulateReturnReversalMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SimulateTokenizationsMutationKey() {
  return ['v1', '/v1/simulate/tokenizations', 'POST'] as const
}

export function getPostV1SimulateTokenizationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.tokenizations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.simulate.tokenizations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.simulate.tokenizations.post>[0]
      options?: Parameters<typeof client.v1.simulate.tokenizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SimulateTokenizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.simulate.tokenizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SimulateTokenizations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.tokenizations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.simulate.tokenizations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.simulate.tokenizations.post>[0]
            options?: Parameters<typeof client.v1.simulate.tokenizations.post>[1]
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
  const mutationDefaults = getPostV1SimulateTokenizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SimulateVoidMutationKey() {
  return ['v1', '/v1/simulate/void', 'POST'] as const
}

export function getPostV1SimulateVoidMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.simulate.void.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.simulate.void.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.simulate.void.post>[0]
      options?: Parameters<typeof client.v1.simulate.void.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SimulateVoidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.simulate.void.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SimulateVoid<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.simulate.void.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.simulate.void.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.simulate.void.post>[0]
            options?: Parameters<typeof client.v1.simulate.void.post>[1]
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
  const mutationDefaults = getPostV1SimulateVoidMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SimulateAccountHoldersEnrollmentReviewMutationKey() {
  return ['v1', '/v1/simulate/account_holders/enrollment_review', 'POST'] as const
}

export function getPostV1SimulateAccountHoldersEnrollmentReviewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.account_holders.enrollment_review.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.simulate.account_holders.enrollment_review.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.simulate.account_holders.enrollment_review.post>[0]
      options?: Parameters<typeof client.v1.simulate.account_holders.enrollment_review.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SimulateAccountHoldersEnrollmentReviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.simulate.account_holders.enrollment_review.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SimulateAccountHoldersEnrollmentReview<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.account_holders.enrollment_review.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.simulate.account_holders.enrollment_review.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.simulate.account_holders.enrollment_review.post>[0]
            options?: Parameters<
              typeof client.v1.simulate.account_holders.enrollment_review.post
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
  const mutationDefaults = getPostV1SimulateAccountHoldersEnrollmentReviewMutationOptions<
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

export function getPostV1SimulateAccountHoldersEnrollmentDocumentReviewMutationKey() {
  return ['v1', '/v1/simulate/account_holders/enrollment_document_review', 'POST'] as const
}

export function getPostV1SimulateAccountHoldersEnrollmentDocumentReviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.simulate.account_holders.enrollment_document_review.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.v1.simulate.account_holders.enrollment_document_review.post>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.simulate.account_holders.enrollment_document_review.post>[0]
      options?: Parameters<
        typeof client.v1.simulate.account_holders.enrollment_document_review.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SimulateAccountHoldersEnrollmentDocumentReviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.v1.simulate.account_holders.enrollment_document_review.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SimulateAccountHoldersEnrollmentDocumentReview<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.simulate.account_holders.enrollment_document_review.post>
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
              ReturnType<typeof client.v1.simulate.account_holders.enrollment_document_review.post>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              typeof client.v1.simulate.account_holders.enrollment_document_review.post
            >[0]
            options?: Parameters<
              typeof client.v1.simulate.account_holders.enrollment_document_review.post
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
  const mutationDefaults = getPostV1SimulateAccountHoldersEnrollmentDocumentReviewMutationOptions<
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

export function getV1StatusQueryKey() {
  return ['v1', '/v1/status'] as const
}

export function getV1StatusQueryOptions(options?: Parameters<typeof client.v1.status.get>[0]) {
  return {
    queryKey: getV1StatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Status<
  TData = Extract<Awaited<ReturnType<typeof client.v1.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.status.get>>, { error: null }>['data'],
          ReturnType<typeof getV1StatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1StatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.status.get({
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

export function getPostV1ThreeDsAuthenticationSimulateMutationKey() {
  return ['v1', '/v1/three_ds_authentication/simulate', 'POST'] as const
}

export function getPostV1ThreeDsAuthenticationSimulateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.three_ds_authentication.simulate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.three_ds_authentication.simulate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.three_ds_authentication.simulate.post>[0]
      options?: Parameters<typeof client.v1.three_ds_authentication.simulate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ThreeDsAuthenticationSimulateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.three_ds_authentication.simulate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ThreeDsAuthenticationSimulate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.three_ds_authentication.simulate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.three_ds_authentication.simulate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.three_ds_authentication.simulate.post>[0]
            options?: Parameters<typeof client.v1.three_ds_authentication.simulate.post>[1]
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
  const mutationDefaults = getPostV1ThreeDsAuthenticationSimulateMutationOptions<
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

export function getPostV1ThreeDsDecisioningSimulateEnterOtpMutationKey() {
  return ['v1', '/v1/three_ds_decisioning/simulate/enter_otp', 'POST'] as const
}

export function getPostV1ThreeDsDecisioningSimulateEnterOtpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.three_ds_decisioning.simulate.enter_otp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.three_ds_decisioning.simulate.enter_otp.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.three_ds_decisioning.simulate.enter_otp.post>[0]
      options?: Parameters<typeof client.v1.three_ds_decisioning.simulate.enter_otp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ThreeDsDecisioningSimulateEnterOtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.three_ds_decisioning.simulate.enter_otp.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ThreeDsDecisioningSimulateEnterOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.three_ds_decisioning.simulate.enter_otp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.three_ds_decisioning.simulate.enter_otp.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.three_ds_decisioning.simulate.enter_otp.post>[0]
            options?: Parameters<typeof client.v1.three_ds_decisioning.simulate.enter_otp.post>[1]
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
  const mutationDefaults = getPostV1ThreeDsDecisioningSimulateEnterOtpMutationOptions<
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

export function getV1ThreeDsAuthenticationThreeDsAuthenticationTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.three_ds_authentication>[0]>,
) {
  return [
    'v1',
    '/v1/three_ds_authentication/{three_ds_authentication_token}',
    toValue(params),
  ] as const
}

export function getV1ThreeDsAuthenticationThreeDsAuthenticationTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.three_ds_authentication>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.three_ds_authentication>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ThreeDsAuthenticationThreeDsAuthenticationTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .three_ds_authentication(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ThreeDsAuthenticationThreeDsAuthenticationToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.three_ds_authentication>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.three_ds_authentication>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.three_ds_authentication>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.three_ds_authentication>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.three_ds_authentication>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ThreeDsAuthenticationThreeDsAuthenticationTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.three_ds_authentication>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ThreeDsAuthenticationThreeDsAuthenticationTokenQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .three_ds_authentication(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ThreeDsDecisioningSecretQueryKey() {
  return ['v1', '/v1/three_ds_decisioning/secret'] as const
}

export function getV1ThreeDsDecisioningSecretQueryOptions(
  options?: Parameters<typeof client.v1.three_ds_decisioning.secret.get>[0],
) {
  return {
    queryKey: getV1ThreeDsDecisioningSecretQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.three_ds_decisioning.secret.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ThreeDsDecisioningSecret<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.three_ds_decisioning.secret.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.three_ds_decisioning.secret.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.three_ds_decisioning.secret.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.three_ds_decisioning.secret.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ThreeDsDecisioningSecretQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.three_ds_decisioning.secret.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ThreeDsDecisioningSecretQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.three_ds_decisioning.secret.get({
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

export function getPostV1ThreeDsDecisioningSecretRotateMutationKey() {
  return ['v1', '/v1/three_ds_decisioning/secret/rotate', 'POST'] as const
}

export function getPostV1ThreeDsDecisioningSecretRotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.three_ds_decisioning.secret.rotate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.three_ds_decisioning.secret.rotate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.three_ds_decisioning.secret.rotate.post>[0]
      options?: Parameters<typeof client.v1.three_ds_decisioning.secret.rotate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ThreeDsDecisioningSecretRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.three_ds_decisioning.secret.rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ThreeDsDecisioningSecretRotate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.three_ds_decisioning.secret.rotate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.three_ds_decisioning.secret.rotate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.three_ds_decisioning.secret.rotate.post>[0]
            options?: Parameters<typeof client.v1.three_ds_decisioning.secret.rotate.post>[1]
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
  const mutationDefaults = getPostV1ThreeDsDecisioningSecretRotateMutationOptions<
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

export function getPostV1ThreeDsDecisioningChallengeResponseMutationKey() {
  return ['v1', '/v1/three_ds_decisioning/challenge_response', 'POST'] as const
}

export function getPostV1ThreeDsDecisioningChallengeResponseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.three_ds_decisioning.challenge_response.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.three_ds_decisioning.challenge_response.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.three_ds_decisioning.challenge_response.post>[0]
      options?: Parameters<typeof client.v1.three_ds_decisioning.challenge_response.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ThreeDsDecisioningChallengeResponseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.three_ds_decisioning.challenge_response.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ThreeDsDecisioningChallengeResponse<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.three_ds_decisioning.challenge_response.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.three_ds_decisioning.challenge_response.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.three_ds_decisioning.challenge_response.post>[0]
            options?: Parameters<typeof client.v1.three_ds_decisioning.challenge_response.post>[1]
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
  const mutationDefaults = getPostV1ThreeDsDecisioningChallengeResponseMutationOptions<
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

export function getV1TokenizationDecisioningSecretQueryKey() {
  return ['v1', '/v1/tokenization_decisioning/secret'] as const
}

export function getV1TokenizationDecisioningSecretQueryOptions(
  options?: Parameters<typeof client.v1.tokenization_decisioning.secret.get>[0],
) {
  return {
    queryKey: getV1TokenizationDecisioningSecretQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.tokenization_decisioning.secret.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1TokenizationDecisioningSecret<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.tokenization_decisioning.secret.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.tokenization_decisioning.secret.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.tokenization_decisioning.secret.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.tokenization_decisioning.secret.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TokenizationDecisioningSecretQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.tokenization_decisioning.secret.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TokenizationDecisioningSecretQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.tokenization_decisioning.secret.get({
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

export function getPostV1TokenizationDecisioningSecretRotateMutationKey() {
  return ['v1', '/v1/tokenization_decisioning/secret/rotate', 'POST'] as const
}

export function getPostV1TokenizationDecisioningSecretRotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.tokenization_decisioning.secret.rotate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.tokenization_decisioning.secret.rotate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.tokenization_decisioning.secret.rotate.post>[0]
      options?: Parameters<typeof client.v1.tokenization_decisioning.secret.rotate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TokenizationDecisioningSecretRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tokenization_decisioning.secret.rotate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TokenizationDecisioningSecretRotate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.tokenization_decisioning.secret.rotate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.tokenization_decisioning.secret.rotate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.tokenization_decisioning.secret.rotate.post>[0]
            options?: Parameters<typeof client.v1.tokenization_decisioning.secret.rotate.post>[1]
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
  const mutationDefaults = getPostV1TokenizationDecisioningSecretRotateMutationOptions<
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

export function getPostV1CardsCardTokenTokenizationsMutationKey() {
  return ['v1', '/v1/cards/{card_token}/tokenizations', 'POST'] as const
}

export function getPostV1CardsCardTokenTokenizationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['tokenizations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cards>['tokenizations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.cards>['tokenizations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.cards>['tokenizations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CardsCardTokenTokenizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .cards(toValue(params))
        .tokenizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CardsCardTokenTokenizations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['tokenizations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['tokenizations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.cards>['tokenizations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['tokenizations']['post']>[1]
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
  const mutationDefaults = getPostV1CardsCardTokenTokenizationsMutationOptions<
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

export function getPostV1TokenizationsTokenizationTokenSelectTfaMethodMutationKey() {
  return ['v1', '/v1/tokenizations/{tokenization_token}/select_tfa_method', 'POST'] as const
}

export function getPostV1TokenizationsTokenizationTokenSelectTfaMethodMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.tokenizations>['select_tfa_method']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['select_tfa_method']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.tokenizations>['select_tfa_method']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.tokenizations>['select_tfa_method']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TokenizationsTokenizationTokenSelectTfaMethodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .tokenizations(toValue(params))
        .select_tfa_method.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TokenizationsTokenizationTokenSelectTfaMethod<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.tokenizations>['select_tfa_method']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.tokenizations>['select_tfa_method']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.tokenizations>['select_tfa_method']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.tokenizations>['select_tfa_method']['post']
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
  const mutationDefaults = getPostV1TokenizationsTokenizationTokenSelectTfaMethodMutationOptions<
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

export function getPostV1TokenizationsTokenizationTokenSubmitTfaMutationKey() {
  return ['v1', '/v1/tokenizations/{tokenization_token}/submit_tfa', 'POST'] as const
}

export function getPostV1TokenizationsTokenizationTokenSubmitTfaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['submit_tfa']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['submit_tfa']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.tokenizations>['submit_tfa']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tokenizations>['submit_tfa']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TokenizationsTokenizationTokenSubmitTfaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .tokenizations(toValue(params))
        .submit_tfa.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TokenizationsTokenizationTokenSubmitTfa<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['submit_tfa']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['submit_tfa']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.tokenizations>['submit_tfa']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.tokenizations>['submit_tfa']['post']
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
  const mutationDefaults = getPostV1TokenizationsTokenizationTokenSubmitTfaMutationOptions<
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

export function getPostV1TokenizationsTokenizationTokenPaymentCredentialsMutationKey() {
  return ['v1', '/v1/tokenizations/{tokenization_token}/payment_credentials', 'POST'] as const
}

export function getPostV1TokenizationsTokenizationTokenPaymentCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.tokenizations>['payment_credentials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.tokenizations>['payment_credentials']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.tokenizations>['payment_credentials']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.tokenizations>['payment_credentials']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TokenizationsTokenizationTokenPaymentCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .tokenizations(toValue(params))
        .payment_credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TokenizationsTokenizationTokenPaymentCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.tokenizations>['payment_credentials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.tokenizations>['payment_credentials']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.tokenizations>['payment_credentials']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.tokenizations>['payment_credentials']['post']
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
  const mutationDefaults = getPostV1TokenizationsTokenizationTokenPaymentCredentialsMutationOptions<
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

export function getV1TokenizationsQueryKey(
  options?: Parameters<typeof client.v1.tokenizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tokenizations', keyArgs] as const
}

export function getV1TokenizationsQueryOptions(
  options?: Parameters<typeof client.v1.tokenizations.get>[0],
) {
  return {
    queryKey: getV1TokenizationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.tokenizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Tokenizations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tokenizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokenizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.tokenizations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.tokenizations.get>>, { error: null }>['data'],
          ReturnType<typeof getV1TokenizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.tokenizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TokenizationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.tokenizations.get({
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

export function getV1TokenizationsTokenizationTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>,
) {
  return ['v1', '/v1/tokenizations/{tokenization_token}', toValue(params)] as const
}

export function getV1TokenizationsTokenizationTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.tokenizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TokenizationsTokenizationTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .tokenizations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TokenizationsTokenizationToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TokenizationsTokenizationTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tokenizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TokenizationsTokenizationTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .tokenizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TokenizationsTokenizationTokenPauseMutationKey() {
  return ['v1', '/v1/tokenizations/{tokenization_token}/pause', 'POST'] as const
}

export function getPostV1TokenizationsTokenizationTokenPauseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['pause']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.tokenizations>['pause']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tokenizations>['pause']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TokenizationsTokenizationTokenPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .tokenizations(toValue(params))
        .pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TokenizationsTokenizationTokenPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['pause']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.tokenizations>['pause']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tokenizations>['pause']['post']>[1]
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
  const mutationDefaults = getPostV1TokenizationsTokenizationTokenPauseMutationOptions<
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

export function getPostV1TokenizationsTokenizationTokenUnpauseMutationKey() {
  return ['v1', '/v1/tokenizations/{tokenization_token}/unpause', 'POST'] as const
}

export function getPostV1TokenizationsTokenizationTokenUnpauseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['unpause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['unpause']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.tokenizations>['unpause']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tokenizations>['unpause']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TokenizationsTokenizationTokenUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .tokenizations(toValue(params))
        .unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TokenizationsTokenizationTokenUnpause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['unpause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['unpause']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.tokenizations>['unpause']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tokenizations>['unpause']['post']>[1]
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
  const mutationDefaults = getPostV1TokenizationsTokenizationTokenUnpauseMutationOptions<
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

export function getPostV1TokenizationsTokenizationTokenDeactivateMutationKey() {
  return ['v1', '/v1/tokenizations/{tokenization_token}/deactivate', 'POST'] as const
}

export function getPostV1TokenizationsTokenizationTokenDeactivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['deactivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['deactivate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.tokenizations>['deactivate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tokenizations>['deactivate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TokenizationsTokenizationTokenDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .tokenizations(toValue(params))
        .deactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TokenizationsTokenizationTokenDeactivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['deactivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['deactivate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.tokenizations>['deactivate']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.tokenizations>['deactivate']['post']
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
  const mutationDefaults = getPostV1TokenizationsTokenizationTokenDeactivateMutationOptions<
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

export function getPostV1TokenizationsTokenizationTokenActivateMutationKey() {
  return ['v1', '/v1/tokenizations/{tokenization_token}/activate', 'POST'] as const
}

export function getPostV1TokenizationsTokenizationTokenActivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.tokenizations>['activate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tokenizations>['activate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TokenizationsTokenizationTokenActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .tokenizations(toValue(params))
        .activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TokenizationsTokenizationTokenActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['activate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.tokenizations>['activate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tokenizations>['activate']['post']>[1]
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
  const mutationDefaults = getPostV1TokenizationsTokenizationTokenActivateMutationOptions<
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

export function getPostV1TokenizationsTokenizationTokenResendActivationCodeMutationKey() {
  return ['v1', '/v1/tokenizations/{tokenization_token}/resend_activation_code', 'POST'] as const
}

export function getPostV1TokenizationsTokenizationTokenResendActivationCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.tokenizations>['resend_activation_code']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.tokenizations>['resend_activation_code']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.tokenizations>['resend_activation_code']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.tokenizations>['resend_activation_code']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TokenizationsTokenizationTokenResendActivationCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .tokenizations(toValue(params))
        .resend_activation_code.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TokenizationsTokenizationTokenResendActivationCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.tokenizations>['resend_activation_code']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.tokenizations>['resend_activation_code']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.tokenizations>['resend_activation_code']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.tokenizations>['resend_activation_code']['post']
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
    getPostV1TokenizationsTokenizationTokenResendActivationCodeMutationOptions<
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

export function getPostV1TokenizationsTokenizationTokenUpdateDigitalCardArtMutationKey() {
  return ['v1', '/v1/tokenizations/{tokenization_token}/update_digital_card_art', 'POST'] as const
}

export function getPostV1TokenizationsTokenizationTokenUpdateDigitalCardArtMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.tokenizations>['update_digital_card_art']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.tokenizations>['update_digital_card_art']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.tokenizations>['update_digital_card_art']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.tokenizations>['update_digital_card_art']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TokenizationsTokenizationTokenUpdateDigitalCardArtMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .tokenizations(toValue(params))
        .update_digital_card_art.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TokenizationsTokenizationTokenUpdateDigitalCardArt<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.tokenizations>['update_digital_card_art']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tokenizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.tokenizations>['update_digital_card_art']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.tokenizations>['update_digital_card_art']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.tokenizations>['update_digital_card_art']['post']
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
    getPostV1TokenizationsTokenizationTokenUpdateDigitalCardArtMutationOptions<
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

export function getV1TransactionsQueryKey(
  options?: Parameters<typeof client.v1.transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/transactions', keyArgs] as const
}

export function getV1TransactionsQueryOptions(
  options?: Parameters<typeof client.v1.transactions.get>[0],
) {
  return {
    queryKey: getV1TransactionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Transactions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.transactions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.transactions.get>>, { error: null }>['data'],
          ReturnType<typeof getV1TransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TransactionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.transactions.get({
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

export function getV1TransactionsTransactionTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transactions>[0]>,
) {
  return ['v1', '/v1/transactions/{transaction_token}', toValue(params)] as const
}

export function getV1TransactionsTransactionTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.transactions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TransactionsTransactionTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .transactions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TransactionsTransactionToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TransactionsTransactionTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TransactionsTransactionTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .transactions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1TransactionMonitoringCasesQueryKey(
  options?: Parameters<typeof client.v1.transaction_monitoring.cases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/transaction_monitoring/cases', keyArgs] as const
}

export function getV1TransactionMonitoringCasesQueryOptions(
  options?: Parameters<typeof client.v1.transaction_monitoring.cases.get>[0],
) {
  return {
    queryKey: getV1TransactionMonitoringCasesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.transaction_monitoring.cases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1TransactionMonitoringCases<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.transaction_monitoring.cases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.transaction_monitoring.cases.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.transaction_monitoring.cases.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.transaction_monitoring.cases.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TransactionMonitoringCasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.transaction_monitoring.cases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TransactionMonitoringCasesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.transaction_monitoring.cases.get({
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

export function getV1TransactionMonitoringCasesCaseTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
) {
  return ['v1', '/v1/transaction_monitoring/cases/{case_token}', toValue(params)] as const
}

export function getV1TransactionMonitoringCasesCaseTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TransactionMonitoringCasesCaseTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.transaction_monitoring
        .cases(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TransactionMonitoringCasesCaseToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TransactionMonitoringCasesCaseTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TransactionMonitoringCasesCaseTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1TransactionMonitoringCasesCaseTokenMutationKey() {
  return ['v1', '/v1/transaction_monitoring/cases/{case_token}', 'PATCH'] as const
}

export function getPatchV1TransactionMonitoringCasesCaseTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1TransactionMonitoringCasesCaseTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.transaction_monitoring
        .cases(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1TransactionMonitoringCasesCaseToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.transaction_monitoring.cases>['patch']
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
  const mutationDefaults = getPatchV1TransactionMonitoringCasesCaseTokenMutationOptions<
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

export function getV1TransactionMonitoringCasesCaseTokenActivityQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.transaction_monitoring.cases>['activity']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/transaction_monitoring/cases/{case_token}/activity',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1TransactionMonitoringCasesCaseTokenActivityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.transaction_monitoring.cases>['activity']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1TransactionMonitoringCasesCaseTokenActivityQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.transaction_monitoring
        .cases(toValue(params))
        .activity.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TransactionMonitoringCasesCaseTokenActivity<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['activity']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['activity']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.transaction_monitoring.cases>['activity']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.transaction_monitoring.cases>['activity']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TransactionMonitoringCasesCaseTokenActivityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.transaction_monitoring.cases>['activity']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1TransactionMonitoringCasesCaseTokenActivityQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(toValue(params))
          .activity.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1TransactionMonitoringCasesCaseTokenTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.transaction_monitoring.cases>['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/transaction_monitoring/cases/{case_token}/transactions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1TransactionMonitoringCasesCaseTokenTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.transaction_monitoring.cases>['transactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1TransactionMonitoringCasesCaseTokenTransactionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.transaction_monitoring
        .cases(toValue(params))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TransactionMonitoringCasesCaseTokenTransactions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['transactions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.transaction_monitoring.cases>['transactions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.transaction_monitoring.cases>['transactions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TransactionMonitoringCasesCaseTokenTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.transaction_monitoring.cases>['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1TransactionMonitoringCasesCaseTokenTransactionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(toValue(params))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1TransactionMonitoringCasesCaseTokenCardsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
) {
  return ['v1', '/v1/transaction_monitoring/cases/{case_token}/cards', toValue(params)] as const
}

export function getV1TransactionMonitoringCasesCaseTokenCardsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.transaction_monitoring.cases>['cards']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1TransactionMonitoringCasesCaseTokenCardsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.transaction_monitoring
        .cases(toValue(params))
        .cards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TransactionMonitoringCasesCaseTokenCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['cards']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['cards']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['cards']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TransactionMonitoringCasesCaseTokenCardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.transaction_monitoring.cases>['cards']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TransactionMonitoringCasesCaseTokenCardsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(toValue(params))
          .cards.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TransactionMonitoringCasesCaseTokenCommentsMutationKey() {
  return ['v1', '/v1/transaction_monitoring/cases/{case_token}/comments', 'POST'] as const
}

export function getPostV1TransactionMonitoringCasesCaseTokenCommentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TransactionMonitoringCasesCaseTokenCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.transaction_monitoring
        .cases(toValue(params))
        .comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TransactionMonitoringCasesCaseTokenComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']['post']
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
  const mutationDefaults = getPostV1TransactionMonitoringCasesCaseTokenCommentsMutationOptions<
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

export function getDeleteV1TransactionMonitoringCasesCaseTokenCommentsCommentTokenMutationKey() {
  return [
    'v1',
    '/v1/transaction_monitoring/cases/{case_token}/comments/{comment_token}',
    'DELETE',
  ] as const
}

export function getDeleteV1TransactionMonitoringCasesCaseTokenCommentsCommentTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TransactionMonitoringCasesCaseTokenCommentsCommentTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.transaction_monitoring
        .cases(toValue(params))
        .comments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TransactionMonitoringCasesCaseTokenCommentsCommentToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']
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
    getDeleteV1TransactionMonitoringCasesCaseTokenCommentsCommentTokenMutationOptions<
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

export function getPatchV1TransactionMonitoringCasesCaseTokenCommentsCommentTokenMutationKey() {
  return [
    'v1',
    '/v1/transaction_monitoring/cases/{case_token}/comments/{comment_token}',
    'PATCH',
  ] as const
}

export function getPatchV1TransactionMonitoringCasesCaseTokenCommentsCommentTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1TransactionMonitoringCasesCaseTokenCommentsCommentTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.transaction_monitoring
        .cases(toValue(params))
        .comments(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1TransactionMonitoringCasesCaseTokenCommentsCommentToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']
              >['patch']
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
    getPatchV1TransactionMonitoringCasesCaseTokenCommentsCommentTokenMutationOptions<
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

export function getV1TransactionMonitoringCasesCaseTokenFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/transaction_monitoring/cases/{case_token}/files',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1TransactionMonitoringCasesCaseTokenFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1TransactionMonitoringCasesCaseTokenFilesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.transaction_monitoring
        .cases(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TransactionMonitoringCasesCaseTokenFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TransactionMonitoringCasesCaseTokenFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1TransactionMonitoringCasesCaseTokenFilesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TransactionMonitoringCasesCaseTokenFilesMutationKey() {
  return ['v1', '/v1/transaction_monitoring/cases/{case_token}/files', 'POST'] as const
}

export function getPostV1TransactionMonitoringCasesCaseTokenFilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TransactionMonitoringCasesCaseTokenFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.transaction_monitoring
        .cases(toValue(params))
        .files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TransactionMonitoringCasesCaseTokenFiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['post']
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
  const mutationDefaults = getPostV1TransactionMonitoringCasesCaseTokenFilesMutationOptions<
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

export function getV1TransactionMonitoringCasesCaseTokenFilesFileTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>[0]
  >,
) {
  return [
    'v1',
    '/v1/transaction_monitoring/cases/{case_token}/files/{file_token}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1TransactionMonitoringCasesCaseTokenFilesFileTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1TransactionMonitoringCasesCaseTokenFilesFileTokenQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.transaction_monitoring
        .cases(toValue(params))
        .files(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TransactionMonitoringCasesCaseTokenFilesFileToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.transaction_monitoring.cases>['files']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.transaction_monitoring.cases>['files']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TransactionMonitoringCasesCaseTokenFilesFileTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1TransactionMonitoringCasesCaseTokenFilesFileTokenQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(toValue(params))
          .files(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1TransactionMonitoringCasesCaseTokenFilesFileTokenMutationKey() {
  return [
    'v1',
    '/v1/transaction_monitoring/cases/{case_token}/files/{file_token}',
    'DELETE',
  ] as const
}

export function getDeleteV1TransactionMonitoringCasesCaseTokenFilesFileTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TransactionMonitoringCasesCaseTokenFilesFileTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.transaction_monitoring
        .cases(toValue(params))
        .files(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TransactionMonitoringCasesCaseTokenFilesFileToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.cases>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.transaction_monitoring.cases>['files']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.transaction_monitoring.cases>['files']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.transaction_monitoring.cases>['files']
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
    getDeleteV1TransactionMonitoringCasesCaseTokenFilesFileTokenMutationOptions<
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

export function getV1TransactionMonitoringQueuesQueryKey(
  options?: Parameters<typeof client.v1.transaction_monitoring.queues.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/transaction_monitoring/queues', keyArgs] as const
}

export function getV1TransactionMonitoringQueuesQueryOptions(
  options?: Parameters<typeof client.v1.transaction_monitoring.queues.get>[0],
) {
  return {
    queryKey: getV1TransactionMonitoringQueuesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.transaction_monitoring.queues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1TransactionMonitoringQueues<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.transaction_monitoring.queues.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.transaction_monitoring.queues.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.transaction_monitoring.queues.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.transaction_monitoring.queues.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TransactionMonitoringQueuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.transaction_monitoring.queues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TransactionMonitoringQueuesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.transaction_monitoring.queues.get({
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

export function getPostV1TransactionMonitoringQueuesMutationKey() {
  return ['v1', '/v1/transaction_monitoring/queues', 'POST'] as const
}

export function getPostV1TransactionMonitoringQueuesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.transaction_monitoring.queues.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.transaction_monitoring.queues.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.transaction_monitoring.queues.post>[0]
      options?: Parameters<typeof client.v1.transaction_monitoring.queues.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TransactionMonitoringQueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.transaction_monitoring.queues.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TransactionMonitoringQueues<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.transaction_monitoring.queues.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.transaction_monitoring.queues.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.transaction_monitoring.queues.post>[0]
            options?: Parameters<typeof client.v1.transaction_monitoring.queues.post>[1]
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
  const mutationDefaults = getPostV1TransactionMonitoringQueuesMutationOptions<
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

export function getV1TransactionMonitoringQueuesQueueTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.queues>[0]>,
) {
  return ['v1', '/v1/transaction_monitoring/queues/{queue_token}', toValue(params)] as const
}

export function getV1TransactionMonitoringQueuesQueueTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.queues>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.transaction_monitoring.queues>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TransactionMonitoringQueuesQueueTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.transaction_monitoring
        .queues(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TransactionMonitoringQueuesQueueToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.queues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TransactionMonitoringQueuesQueueTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.transaction_monitoring.queues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TransactionMonitoringQueuesQueueTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.transaction_monitoring
          .queues(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1TransactionMonitoringQueuesQueueTokenMutationKey() {
  return ['v1', '/v1/transaction_monitoring/queues/{queue_token}', 'DELETE'] as const
}

export function getDeleteV1TransactionMonitoringQueuesQueueTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.queues>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.transaction_monitoring.queues>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.transaction_monitoring.queues>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TransactionMonitoringQueuesQueueTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.transaction_monitoring
        .queues(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TransactionMonitoringQueuesQueueToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.queues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.transaction_monitoring.queues>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.transaction_monitoring.queues>['delete']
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
  const mutationDefaults = getDeleteV1TransactionMonitoringQueuesQueueTokenMutationOptions<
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

export function getPatchV1TransactionMonitoringQueuesQueueTokenMutationKey() {
  return ['v1', '/v1/transaction_monitoring/queues/{queue_token}', 'PATCH'] as const
}

export function getPatchV1TransactionMonitoringQueuesQueueTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.queues>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.transaction_monitoring.queues>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.transaction_monitoring.queues>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1TransactionMonitoringQueuesQueueTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.transaction_monitoring
        .queues(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1TransactionMonitoringQueuesQueueToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transaction_monitoring.queues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.transaction_monitoring.queues>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.transaction_monitoring.queues>['patch']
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
  const mutationDefaults = getPatchV1TransactionMonitoringQueuesQueueTokenMutationOptions<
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

export function getPostV1TransferMutationKey() {
  return ['v1', '/v1/transfer', 'POST'] as const
}

export function getPostV1TransferMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.transfer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.transfer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.transfer.post>[0]
      options?: Parameters<typeof client.v1.transfer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.transfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Transfer<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.transfer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.transfer.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.transfer.post>[0]
            options?: Parameters<typeof client.v1.transfer.post>[1]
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
  const mutationDefaults = getPostV1TransferMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TransferLimitsQueryKey(
  options?: Parameters<typeof client.v1.transfer_limits.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/transfer_limits', keyArgs] as const
}

export function getV1TransferLimitsQueryOptions(
  options?: Parameters<typeof client.v1.transfer_limits.get>[0],
) {
  return {
    queryKey: getV1TransferLimitsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.transfer_limits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1TransferLimits<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.transfer_limits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.transfer_limits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.transfer_limits.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.transfer_limits.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TransferLimitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.transfer_limits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TransferLimitsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.transfer_limits.get({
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

export function getV1BookTransfersQueryKey(
  options?: Parameters<typeof client.v1.book_transfers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/book_transfers', keyArgs] as const
}

export function getV1BookTransfersQueryOptions(
  options?: Parameters<typeof client.v1.book_transfers.get>[0],
) {
  return {
    queryKey: getV1BookTransfersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.book_transfers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1BookTransfers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.book_transfers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.book_transfers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.book_transfers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.book_transfers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BookTransfersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.book_transfers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BookTransfersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.book_transfers.get({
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

export function getPostV1BookTransfersMutationKey() {
  return ['v1', '/v1/book_transfers', 'POST'] as const
}

export function getPostV1BookTransfersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.book_transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.book_transfers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.book_transfers.post>[0]
      options?: Parameters<typeof client.v1.book_transfers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BookTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.book_transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BookTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.book_transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.book_transfers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.book_transfers.post>[0]
            options?: Parameters<typeof client.v1.book_transfers.post>[1]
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
  const mutationDefaults = getPostV1BookTransfersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BookTransfersBookTransferTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.book_transfers>[0]>,
) {
  return ['v1', '/v1/book_transfers/{book_transfer_token}', toValue(params)] as const
}

export function getV1BookTransfersBookTransferTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.book_transfers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.book_transfers>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BookTransfersBookTransferTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .book_transfers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BookTransfersBookTransferToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.book_transfers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BookTransfersBookTransferTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.book_transfers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BookTransfersBookTransferTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .book_transfers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1BookTransfersBookTransferTokenRetryMutationKey() {
  return ['v1', '/v1/book_transfers/{book_transfer_token}/retry', 'POST'] as const
}

export function getPostV1BookTransfersBookTransferTokenRetryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.book_transfers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.book_transfers>['retry']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.book_transfers>['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BookTransfersBookTransferTokenRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .book_transfers(toValue(params))
        .retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BookTransfersBookTransferTokenRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.book_transfers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['retry']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.book_transfers>['retry']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.book_transfers>['retry']['post']>[1]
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
  const mutationDefaults = getPostV1BookTransfersBookTransferTokenRetryMutationOptions<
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

export function getPostV1BookTransfersBookTransferTokenReverseMutationKey() {
  return ['v1', '/v1/book_transfers/{book_transfer_token}/reverse', 'POST'] as const
}

export function getPostV1BookTransfersBookTransferTokenReverseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['reverse']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.book_transfers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['reverse']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.book_transfers>['reverse']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.book_transfers>['reverse']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BookTransfersBookTransferTokenReverseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .book_transfers(toValue(params))
        .reverse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BookTransfersBookTransferTokenReverse<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['reverse']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.book_transfers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['reverse']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.book_transfers>['reverse']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.book_transfers>['reverse']['post']>[1]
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
  const mutationDefaults = getPostV1BookTransfersBookTransferTokenReverseMutationOptions<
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

export function getV1ExternalPaymentsQueryKey(
  options?: Parameters<typeof client.v1.external_payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/external_payments', keyArgs] as const
}

export function getV1ExternalPaymentsQueryOptions(
  options?: Parameters<typeof client.v1.external_payments.get>[0],
) {
  return {
    queryKey: getV1ExternalPaymentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.external_payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ExternalPayments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.external_payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.external_payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.external_payments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.external_payments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ExternalPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.external_payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ExternalPaymentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.external_payments.get({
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

export function getPostV1ExternalPaymentsMutationKey() {
  return ['v1', '/v1/external_payments', 'POST'] as const
}

export function getPostV1ExternalPaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.external_payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.external_payments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.external_payments.post>[0]
      options?: Parameters<typeof client.v1.external_payments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ExternalPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.external_payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ExternalPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.external_payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.external_payments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.external_payments.post>[0]
            options?: Parameters<typeof client.v1.external_payments.post>[1]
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
  const mutationDefaults = getPostV1ExternalPaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ExternalPaymentsExternalPaymentTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.external_payments>[0]>,
) {
  return ['v1', '/v1/external_payments/{external_payment_token}', toValue(params)] as const
}

export function getV1ExternalPaymentsExternalPaymentTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.external_payments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.external_payments>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ExternalPaymentsExternalPaymentTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .external_payments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ExternalPaymentsExternalPaymentToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.external_payments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ExternalPaymentsExternalPaymentTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.external_payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ExternalPaymentsExternalPaymentTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .external_payments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ExternalPaymentsExternalPaymentTokenSettleMutationKey() {
  return ['v1', '/v1/external_payments/{external_payment_token}/settle', 'POST'] as const
}

export function getPostV1ExternalPaymentsExternalPaymentTokenSettleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['settle']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.external_payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['settle']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.external_payments>['settle']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.external_payments>['settle']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ExternalPaymentsExternalPaymentTokenSettleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .external_payments(toValue(params))
        .settle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ExternalPaymentsExternalPaymentTokenSettle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['settle']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.external_payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['settle']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.external_payments>['settle']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_payments>['settle']['post']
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
  const mutationDefaults = getPostV1ExternalPaymentsExternalPaymentTokenSettleMutationOptions<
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

export function getPostV1ExternalPaymentsExternalPaymentTokenReleaseMutationKey() {
  return ['v1', '/v1/external_payments/{external_payment_token}/release', 'POST'] as const
}

export function getPostV1ExternalPaymentsExternalPaymentTokenReleaseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['release']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.external_payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['release']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.external_payments>['release']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.external_payments>['release']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ExternalPaymentsExternalPaymentTokenReleaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .external_payments(toValue(params))
        .release.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ExternalPaymentsExternalPaymentTokenRelease<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['release']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.external_payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['release']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.external_payments>['release']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_payments>['release']['post']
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
  const mutationDefaults = getPostV1ExternalPaymentsExternalPaymentTokenReleaseMutationOptions<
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

export function getPostV1ExternalPaymentsExternalPaymentTokenCancelMutationKey() {
  return ['v1', '/v1/external_payments/{external_payment_token}/cancel', 'POST'] as const
}

export function getPostV1ExternalPaymentsExternalPaymentTokenCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.external_payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.external_payments>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.external_payments>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ExternalPaymentsExternalPaymentTokenCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .external_payments(toValue(params))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ExternalPaymentsExternalPaymentTokenCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.external_payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.external_payments>['cancel']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_payments>['cancel']['post']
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
  const mutationDefaults = getPostV1ExternalPaymentsExternalPaymentTokenCancelMutationOptions<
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

export function getPostV1ExternalPaymentsExternalPaymentTokenReverseMutationKey() {
  return ['v1', '/v1/external_payments/{external_payment_token}/reverse', 'POST'] as const
}

export function getPostV1ExternalPaymentsExternalPaymentTokenReverseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['reverse']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.external_payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['reverse']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.external_payments>['reverse']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.external_payments>['reverse']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ExternalPaymentsExternalPaymentTokenReverseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .external_payments(toValue(params))
        .reverse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ExternalPaymentsExternalPaymentTokenReverse<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['reverse']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.external_payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['reverse']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.external_payments>['reverse']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_payments>['reverse']['post']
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
  const mutationDefaults = getPostV1ExternalPaymentsExternalPaymentTokenReverseMutationOptions<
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

export function getV1ManagementOperationsQueryKey(
  options?: Parameters<typeof client.v1.management_operations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/management_operations', keyArgs] as const
}

export function getV1ManagementOperationsQueryOptions(
  options?: Parameters<typeof client.v1.management_operations.get>[0],
) {
  return {
    queryKey: getV1ManagementOperationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.management_operations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ManagementOperations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.management_operations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.management_operations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.management_operations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.management_operations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ManagementOperationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.management_operations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ManagementOperationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.management_operations.get({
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

export function getPostV1ManagementOperationsMutationKey() {
  return ['v1', '/v1/management_operations', 'POST'] as const
}

export function getPostV1ManagementOperationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.management_operations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.management_operations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.management_operations.post>[0]
      options?: Parameters<typeof client.v1.management_operations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ManagementOperationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.management_operations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ManagementOperations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.management_operations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.management_operations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.management_operations.post>[0]
            options?: Parameters<typeof client.v1.management_operations.post>[1]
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
  const mutationDefaults = getPostV1ManagementOperationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ManagementOperationsManagementOperationTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.management_operations>[0]>,
) {
  return ['v1', '/v1/management_operations/{management_operation_token}', toValue(params)] as const
}

export function getV1ManagementOperationsManagementOperationTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.management_operations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.management_operations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ManagementOperationsManagementOperationTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .management_operations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ManagementOperationsManagementOperationToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.management_operations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.management_operations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.management_operations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.management_operations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.management_operations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ManagementOperationsManagementOperationTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.management_operations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ManagementOperationsManagementOperationTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .management_operations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ManagementOperationsManagementOperationTokenReverseMutationKey() {
  return ['v1', '/v1/management_operations/{management_operation_token}/reverse', 'POST'] as const
}

export function getPostV1ManagementOperationsManagementOperationTokenReverseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.management_operations>['reverse']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.management_operations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.management_operations>['reverse']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.management_operations>['reverse']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.management_operations>['reverse']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ManagementOperationsManagementOperationTokenReverseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .management_operations(toValue(params))
        .reverse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ManagementOperationsManagementOperationTokenReverse<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.management_operations>['reverse']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.management_operations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.management_operations>['reverse']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.management_operations>['reverse']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.management_operations>['reverse']['post']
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
    getPostV1ManagementOperationsManagementOperationTokenReverseMutationOptions<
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

export function getV1NetworkProgramsQueryKey(
  options?: Parameters<typeof client.v1.network_programs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/network_programs', keyArgs] as const
}

export function getV1NetworkProgramsQueryOptions(
  options?: Parameters<typeof client.v1.network_programs.get>[0],
) {
  return {
    queryKey: getV1NetworkProgramsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.network_programs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1NetworkPrograms<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.network_programs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.network_programs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.network_programs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.network_programs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1NetworkProgramsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.network_programs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1NetworkProgramsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.network_programs.get({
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

export function getV1NetworkProgramsNetworkProgramTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.network_programs>[0]>,
) {
  return ['v1', '/v1/network_programs/{network_program_token}', toValue(params)] as const
}

export function getV1NetworkProgramsNetworkProgramTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.network_programs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.network_programs>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1NetworkProgramsNetworkProgramTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .network_programs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1NetworkProgramsNetworkProgramToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.network_programs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.network_programs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.network_programs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.network_programs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.network_programs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1NetworkProgramsNetworkProgramTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.network_programs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1NetworkProgramsNetworkProgramTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .network_programs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FundingEventsQueryKey(
  options?: Parameters<typeof client.v1.funding_events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/funding_events', keyArgs] as const
}

export function getV1FundingEventsQueryOptions(
  options?: Parameters<typeof client.v1.funding_events.get>[0],
) {
  return {
    queryKey: getV1FundingEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.funding_events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1FundingEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.funding_events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.funding_events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.funding_events.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.funding_events.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FundingEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.funding_events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1FundingEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.funding_events.get({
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

export function getV1FundingEventsFundingEventTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.funding_events>[0]>,
) {
  return ['v1', '/v1/funding_events/{funding_event_token}', toValue(params)] as const
}

export function getV1FundingEventsFundingEventTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.funding_events>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.funding_events>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FundingEventsFundingEventTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .funding_events(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FundingEventsFundingEventToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.funding_events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FundingEventsFundingEventTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.funding_events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FundingEventsFundingEventTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .funding_events(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FundingEventsFundingEventTokenDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.funding_events>[0]>,
) {
  return ['v1', '/v1/funding_events/{funding_event_token}/details', toValue(params)] as const
}

export function getV1FundingEventsFundingEventTokenDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.funding_events>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.funding_events>['details']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FundingEventsFundingEventTokenDetailsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .funding_events(toValue(params))
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FundingEventsFundingEventTokenDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['details']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.funding_events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['details']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['details']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FundingEventsFundingEventTokenDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.funding_events>['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FundingEventsFundingEventTokenDetailsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .funding_events(toValue(params))
          .details.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2DisputesQueryKey(options?: Parameters<typeof client.v2.disputes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/disputes', keyArgs] as const
}

export function getV2DisputesQueryOptions(options?: Parameters<typeof client.v2.disputes.get>[0]) {
  return {
    queryKey: getV2DisputesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.disputes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Disputes<
  TData = Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disputes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
          ReturnType<typeof getV2DisputesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.disputes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2DisputesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.disputes.get({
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

export function getV2DisputesDisputeTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
) {
  return ['v2', '/v2/disputes/{dispute_token}', toValue(params)] as const
}

export function getV2DisputesDisputeTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.disputes>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2DisputesDisputeTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .disputes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2DisputesDisputeToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DisputesDisputeTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.disputes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2DisputesDisputeTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .disputes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
