import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getGetV1AccountHoldersKey(
  options?: Parameters<typeof client.v1.account_holders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/account_holders', keyArgs] as const
}

export function useGetV1AccountHolders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account_holders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account_holders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.account_holders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountHoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.account_holders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account_holders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountHolders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account_holders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account_holders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.account_holders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountHoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.account_holders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account_holders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AccountHoldersKey() {
  return ['v1', '/v1/account_holders', 'POST'] as const
}

export function usePostV1AccountHolders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account_holders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account_holders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.account_holders.post>[0]
      options?: Parameters<typeof client.v1.account_holders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AccountHoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.account_holders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.account_holders.post>[0]
        options?: Parameters<typeof client.v1.account_holders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.account_holders.post>[0]
            options?: Parameters<typeof client.v1.account_holders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.account_holders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AccountHoldersAccountHolderTokenKey(
  params: Parameters<typeof client.v1.account_holders>[0],
) {
  return ['v1', '/v1/account_holders/{account_holder_token}', params] as const
}

export function useGetV1AccountHoldersAccountHolderToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.account_holders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.account_holders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountHoldersAccountHolderTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account_holders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountHoldersAccountHolderToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.account_holders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.account_holders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountHoldersAccountHolderTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account_holders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1AccountHoldersAccountHolderTokenKey() {
  return ['v1', '/v1/account_holders/{account_holder_token}', 'PATCH'] as const
}

export function usePatchV1AccountHoldersAccountHolderToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.account_holders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.account_holders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.account_holders>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AccountHoldersAccountHolderTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.account_holders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.account_holders>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.account_holders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.account_holders>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.account_holders(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AccountHoldersAccountHolderTokenDocumentsKey(
  params: Parameters<typeof client.v1.account_holders>[0],
) {
  return ['v1', '/v1/account_holders/{account_holder_token}/documents', params] as const
}

export function useGetV1AccountHoldersAccountHolderTokenDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.account_holders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.account_holders>['documents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountHoldersAccountHolderTokenDocumentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account_holders(params).documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountHoldersAccountHolderTokenDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.account_holders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.account_holders>['documents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountHoldersAccountHolderTokenDocumentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account_holders(params).documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AccountHoldersAccountHolderTokenDocumentsKey() {
  return ['v1', '/v1/account_holders/{account_holder_token}/documents', 'POST'] as const
}

export function usePostV1AccountHoldersAccountHolderTokenDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.account_holders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.account_holders>['documents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.account_holders>['documents']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AccountHoldersAccountHolderTokenDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.account_holders>['documents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.account_holders>['documents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.account_holders>['documents']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.account_holders>['documents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .account_holders(params)
          .documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AccountHoldersAccountHolderTokenDocumentsDocumentTokenKey(
  params: Parameters<typeof client.v1.account_holders>[0],
  params2: Parameters<ReturnType<typeof client.v1.account_holders>['documents']>[0],
) {
  return [
    'v1',
    '/v1/account_holders/{account_holder_token}/documents/{document_token}',
    params,
    params2,
  ] as const
}

export function useGetV1AccountHoldersAccountHolderTokenDocumentsDocumentToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.account_holders>[0],
  params2: Parameters<ReturnType<typeof client.v1.account_holders>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.account_holders>['documents']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountHoldersAccountHolderTokenDocumentsDocumentTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .account_holders(params)
          .documents(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountHoldersAccountHolderTokenDocumentsDocumentToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.account_holders>[0],
  params2: Parameters<ReturnType<typeof client.v1.account_holders>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.account_holders>['documents']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountHoldersAccountHolderTokenDocumentsDocumentTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.account_holders>['documents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .account_holders(params)
          .documents(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AccountHoldersAccountHolderTokenEntitiesKey() {
  return ['v1', '/v1/account_holders/{account_holder_token}/entities', 'POST'] as const
}

export function usePostV1AccountHoldersAccountHolderTokenEntities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['entities']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.account_holders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['entities']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.account_holders>['entities']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.account_holders>['entities']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AccountHoldersAccountHolderTokenEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.account_holders>['entities']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.account_holders>['entities']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.account_holders>['entities']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.account_holders>['entities']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.account_holders>['entities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .account_holders(params)
          .entities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AccountHoldersAccountHolderTokenEntitiesEntityTokenKey() {
  return [
    'v1',
    '/v1/account_holders/{account_holder_token}/entities/{entity_token}',
    'DELETE',
  ] as const
}

export function useDeleteV1AccountHoldersAccountHolderTokenEntitiesEntityToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.account_holders>['entities']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.account_holders>[0],
  params2: Parameters<ReturnType<typeof client.v1.account_holders>['entities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.account_holders>['entities']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.account_holders>['entities']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.account_holders>['entities']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AccountHoldersAccountHolderTokenEntitiesEntityTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.account_holders>['entities']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.account_holders>['entities']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.account_holders>['entities']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.account_holders>['entities']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.account_holders>['entities']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .account_holders(params)
          .entities(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AccountsKey(options?: Parameters<typeof client.v1.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts', keyArgs] as const
}

export function useGetV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AccountsAccountTokenKey(params: Parameters<typeof client.v1.accounts>[0]) {
  return ['v1', '/v1/accounts/{account_token}', params] as const
}

export function useGetV1AccountsAccountToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountsAccountTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountsAccountToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountsAccountTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1AccountsAccountTokenKey() {
  return ['v1', '/v1/accounts/{account_token}', 'PATCH'] as const
}

export function usePatchV1AccountsAccountToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.accounts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AccountsAccountTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.accounts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.accounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.accounts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.accounts(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AccountsAccountTokenSpendLimitsKey(
  params: Parameters<typeof client.v1.accounts>[0],
) {
  return ['v1', '/v1/accounts/{account_token}/spend_limits', params] as const
}

export function useGetV1AccountsAccountTokenSpendLimits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['spend_limits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['spend_limits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.accounts>['spend_limits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountsAccountTokenSpendLimitsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['spend_limits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accounts(params).spend_limits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountsAccountTokenSpendLimits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['spend_limits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['spend_limits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.accounts>['spend_limits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountsAccountTokenSpendLimitsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['spend_limits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accounts(params).spend_limits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AuthRulesKey(options?: Parameters<typeof client.v2.auth_rules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/auth_rules', keyArgs] as const
}

export function useGetV2AuthRules<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.auth_rules.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.auth_rules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.auth_rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AuthRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.auth_rules.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.auth_rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AuthRules<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.auth_rules.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.auth_rules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.auth_rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AuthRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.auth_rules.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.auth_rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AuthRulesKey() {
  return ['v2', '/v2/auth_rules', 'POST'] as const
}

export function usePostV2AuthRules<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.auth_rules.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.auth_rules.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.auth_rules.post>[0]
      options?: Parameters<typeof client.v2.auth_rules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AuthRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.auth_rules.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.auth_rules.post>[0]
        options?: Parameters<typeof client.v2.auth_rules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.auth_rules.post>[0]
            options?: Parameters<typeof client.v2.auth_rules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.auth_rules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AuthRulesAuthRuleTokenKey(
  params: Parameters<typeof client.v2.auth_rules>[0],
) {
  return ['v2', '/v2/auth_rules/{auth_rule_token}', params] as const
}

export function useGetV2AuthRulesAuthRuleToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.auth_rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AuthRulesAuthRuleTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.auth_rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AuthRulesAuthRuleToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.auth_rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AuthRulesAuthRuleTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.auth_rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2AuthRulesAuthRuleTokenKey() {
  return ['v2', '/v2/auth_rules/{auth_rule_token}', 'DELETE'] as const
}

export function useDeleteV2AuthRulesAuthRuleToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.auth_rules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.auth_rules>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2AuthRulesAuthRuleTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.auth_rules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.auth_rules>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.auth_rules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.auth_rules>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.auth_rules(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2AuthRulesAuthRuleTokenKey() {
  return ['v2', '/v2/auth_rules/{auth_rule_token}', 'PATCH'] as const
}

export function usePatchV2AuthRulesAuthRuleToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.auth_rules>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.auth_rules>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2AuthRulesAuthRuleTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.auth_rules>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.auth_rules>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.auth_rules>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.auth_rules>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.auth_rules(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2AuthRulesAuthRuleTokenEntitiesKey() {
  return ['v2', '/v2/auth_rules/{auth_rule_token}/entities', 'PATCH'] as const
}

export function usePatchV2AuthRulesAuthRuleTokenEntities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['entities']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['entities']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.auth_rules>['entities']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.auth_rules>['entities']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2AuthRulesAuthRuleTokenEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['entities']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.auth_rules>['entities']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.auth_rules>['entities']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.auth_rules>['entities']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.auth_rules>['entities']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .auth_rules(params)
          .entities.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2AuthRulesAuthRuleTokenDraftKey() {
  return ['v2', '/v2/auth_rules/{auth_rule_token}/draft', 'POST'] as const
}

export function usePostV2AuthRulesAuthRuleTokenDraft<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['draft']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['draft']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.auth_rules>['draft']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.auth_rules>['draft']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AuthRulesAuthRuleTokenDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['draft']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.auth_rules>['draft']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.auth_rules>['draft']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.auth_rules>['draft']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.auth_rules>['draft']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.auth_rules(params).draft.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AuthRulesAuthRuleTokenFeaturesKey(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options?: Parameters<ReturnType<typeof client.v2.auth_rules>['features']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/auth_rules/{auth_rule_token}/features', params, keyArgs] as const
}

export function useGetV2AuthRulesAuthRuleTokenFeatures<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['features']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['features']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.auth_rules>['features']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AuthRulesAuthRuleTokenFeaturesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['features']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.auth_rules(params).features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AuthRulesAuthRuleTokenFeatures<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['features']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['features']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.auth_rules>['features']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AuthRulesAuthRuleTokenFeaturesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['features']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.auth_rules(params).features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AuthRulesAuthRuleTokenPromoteKey() {
  return ['v2', '/v2/auth_rules/{auth_rule_token}/promote', 'POST'] as const
}

export function usePostV2AuthRulesAuthRuleTokenPromote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['promote']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['promote']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.auth_rules>['promote']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.auth_rules>['promote']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AuthRulesAuthRuleTokenPromoteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['promote']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.auth_rules>['promote']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.auth_rules>['promote']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.auth_rules>['promote']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.auth_rules>['promote']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .auth_rules(params)
          .promote.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AuthRulesAuthRuleTokenVersionsKey(
  params: Parameters<typeof client.v2.auth_rules>[0],
) {
  return ['v2', '/v2/auth_rules/{auth_rule_token}/versions', params] as const
}

export function useGetV2AuthRulesAuthRuleTokenVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.auth_rules>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AuthRulesAuthRuleTokenVersionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.auth_rules(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AuthRulesAuthRuleTokenVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.auth_rules>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AuthRulesAuthRuleTokenVersionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.auth_rules(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AuthRulesAuthRuleTokenReportKey(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options: Parameters<ReturnType<typeof client.v2.auth_rules>['report']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/auth_rules/{auth_rule_token}/report', params, keyArgs] as const
}

export function useGetV2AuthRulesAuthRuleTokenReport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['report']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['report']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.auth_rules>['report']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AuthRulesAuthRuleTokenReportKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['report']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.auth_rules(params).report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AuthRulesAuthRuleTokenReport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['report']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['report']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.auth_rules>['report']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AuthRulesAuthRuleTokenReportKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['report']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.auth_rules(params).report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AuthRulesAuthRuleTokenBacktestsKey(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options?: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/auth_rules/{auth_rule_token}/backtests', params, keyArgs] as const
}

export function useGetV2AuthRulesAuthRuleTokenBacktests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AuthRulesAuthRuleTokenBacktestsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.auth_rules(params).backtests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AuthRulesAuthRuleTokenBacktests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AuthRulesAuthRuleTokenBacktestsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.auth_rules(params).backtests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AuthRulesAuthRuleTokenBacktestsKey() {
  return ['v2', '/v2/auth_rules/{auth_rule_token}/backtests', 'POST'] as const
}

export function usePostV2AuthRulesAuthRuleTokenBacktests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth_rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AuthRulesAuthRuleTokenBacktestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .auth_rules(params)
          .backtests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AuthRulesAuthRuleTokenBacktestsAuthRuleBacktestTokenKey(
  params: Parameters<typeof client.v2.auth_rules>[0],
  params2: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']>[0],
) {
  return [
    'v2',
    '/v2/auth_rules/{auth_rule_token}/backtests/{auth_rule_backtest_token}',
    params,
    params2,
  ] as const
}

export function useGetV2AuthRulesAuthRuleTokenBacktestsAuthRuleBacktestToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth_rules>[0],
  params2: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AuthRulesAuthRuleTokenBacktestsAuthRuleBacktestTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .auth_rules(params)
          .backtests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AuthRulesAuthRuleTokenBacktestsAuthRuleBacktestToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth_rules>[0],
  params2: Parameters<ReturnType<typeof client.v2.auth_rules>['backtests']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AuthRulesAuthRuleTokenBacktestsAuthRuleBacktestTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.auth_rules>['backtests']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .auth_rules(params)
          .backtests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AuthRulesResultsKey(
  options?: Parameters<typeof client.v2.auth_rules.results.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/auth_rules/results', keyArgs] as const
}

export function useGetV2AuthRulesResults<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.auth_rules.results.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.auth_rules.results.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.auth_rules.results.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AuthRulesResultsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.auth_rules.results.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.auth_rules.results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AuthRulesResults<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.auth_rules.results.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.auth_rules.results.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.auth_rules.results.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AuthRulesResultsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.auth_rules.results.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.auth_rules.results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CardsCardTokenSignalsKey(params: Parameters<typeof client.v1.cards>[0]) {
  return ['v1', '/v1/cards/{card_token}/signals', params] as const
}

export function useGetV1CardsCardTokenSignals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['signals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['signals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.cards>['signals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardsCardTokenSignalsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['signals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.cards(params).signals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CardsCardTokenSignals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['signals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['signals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.cards>['signals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardsCardTokenSignalsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['signals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.cards(params).signals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AccountsAccountTokenSignalsKey(
  params: Parameters<typeof client.v1.accounts>[0],
) {
  return ['v1', '/v1/accounts/{account_token}/signals', params] as const
}

export function useGetV1AccountsAccountTokenSignals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['signals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['signals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.accounts>['signals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountsAccountTokenSignalsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['signals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accounts(params).signals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountsAccountTokenSignals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['signals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['signals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.accounts>['signals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountsAccountTokenSignalsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['signals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accounts(params).signals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AuthStreamSecretKey() {
  return ['v1', '/v1/auth_stream/secret'] as const
}

export function useGetV1AuthStreamSecret<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth_stream.secret.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.auth_stream.secret.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.auth_stream.secret.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AuthStreamSecretKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.auth_stream.secret.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.auth_stream.secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AuthStreamSecret<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth_stream.secret.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.auth_stream.secret.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.auth_stream.secret.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AuthStreamSecretKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.auth_stream.secret.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.auth_stream.secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AuthStreamSecretRotateKey() {
  return ['v1', '/v1/auth_stream/secret/rotate', 'POST'] as const
}

export function usePostV1AuthStreamSecretRotate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth_stream.secret.rotate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.auth_stream.secret.rotate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.auth_stream.secret.rotate.post>[0]
      options?: Parameters<typeof client.v1.auth_stream.secret.rotate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AuthStreamSecretRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.auth_stream.secret.rotate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.auth_stream.secret.rotate.post>[0]
        options?: Parameters<typeof client.v1.auth_stream.secret.rotate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.auth_stream.secret.rotate.post>[0]
            options?: Parameters<typeof client.v1.auth_stream.secret.rotate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.auth_stream.secret.rotate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BalancesKey(options?: Parameters<typeof client.v1.balances.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/balances', keyArgs] as const
}

export function useGetV1Balances<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.balances.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.balances.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.balances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BalancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.balances.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Balances<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.balances.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.balances.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.balances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BalancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.balances.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CardProgramsKey(
  options?: Parameters<typeof client.v1.card_programs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/card_programs', keyArgs] as const
}

export function useGetV1CardPrograms<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.card_programs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.card_programs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.card_programs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardProgramsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.card_programs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.card_programs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CardPrograms<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.card_programs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.card_programs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.card_programs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardProgramsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.card_programs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.card_programs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CardProgramsCardProgramTokenKey(
  params: Parameters<typeof client.v1.card_programs>[0],
) {
  return ['v1', '/v1/card_programs/{card_program_token}', params] as const
}

export function useGetV1CardProgramsCardProgramToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.card_programs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.card_programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.card_programs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.card_programs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardProgramsCardProgramTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.card_programs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.card_programs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CardProgramsCardProgramToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.card_programs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.card_programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.card_programs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.card_programs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardProgramsCardProgramTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.card_programs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.card_programs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CardsKey(options?: Parameters<typeof client.v1.cards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/cards', keyArgs] as const
}

export function useGetV1Cards<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.cards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.cards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.cards.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.cards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Cards<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.cards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.cards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.cards.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.cards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CardsKey() {
  return ['v1', '/v1/cards', 'POST'] as const
}

export function usePostV1Cards<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cards.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.cards.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.cards.post>[0]
      options?: Parameters<typeof client.v1.cards.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.cards.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.cards.post>[0]
        options?: Parameters<typeof client.v1.cards.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.cards.post>[0]
            options?: Parameters<typeof client.v1.cards.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.cards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CardsSearchByPanKey() {
  return ['v1', '/v1/cards/search_by_pan', 'POST'] as const
}

export function usePostV1CardsSearchByPan<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cards.search_by_pan.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.cards.search_by_pan.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.cards.search_by_pan.post>[0]
      options?: Parameters<typeof client.v1.cards.search_by_pan.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CardsSearchByPanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.cards.search_by_pan.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.cards.search_by_pan.post>[0]
        options?: Parameters<typeof client.v1.cards.search_by_pan.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.cards.search_by_pan.post>[0]
            options?: Parameters<typeof client.v1.cards.search_by_pan.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.cards.search_by_pan.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CardsCardTokenKey(params: Parameters<typeof client.v1.cards>[0]) {
  return ['v1', '/v1/cards/{card_token}', params] as const
}

export function useGetV1CardsCardToken<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.cards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardsCardTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.cards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CardsCardToken<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.cards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardsCardTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.cards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1CardsCardTokenKey() {
  return ['v1', '/v1/cards/{card_token}', 'PATCH'] as const
}

export function usePatchV1CardsCardToken<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.cards>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.cards>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.cards>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1CardsCardTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.cards>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.cards>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.cards>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.cards(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CardsCardTokenBalancesKey(
  params: Parameters<typeof client.v1.cards>[0],
  options?: Parameters<ReturnType<typeof client.v1.cards>['balances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/cards/{card_token}/balances', params, keyArgs] as const
}

export function useGetV1CardsCardTokenBalances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.cards>['balances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardsCardTokenBalancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.cards(params).balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CardsCardTokenBalances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.cards>['balances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardsCardTokenBalancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.cards(params).balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CardsCardTokenFinancialTransactionsKey(
  params: Parameters<typeof client.v1.cards>[0],
  options?: Parameters<ReturnType<typeof client.v1.cards>['financial_transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/cards/{card_token}/financial_transactions', params, keyArgs] as const
}

export function useGetV1CardsCardTokenFinancialTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.cards>['financial_transactions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardsCardTokenFinancialTransactionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .cards(params)
          .financial_transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CardsCardTokenFinancialTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.cards>['financial_transactions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardsCardTokenFinancialTransactionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .cards(params)
          .financial_transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CardsCardTokenFinancialTransactionsFinancialTransactionTokenKey(
  params: Parameters<typeof client.v1.cards>[0],
  params2: Parameters<ReturnType<typeof client.v1.cards>['financial_transactions']>[0],
) {
  return [
    'v1',
    '/v1/cards/{card_token}/financial_transactions/{financial_transaction_token}',
    params,
    params2,
  ] as const
}

export function useGetV1CardsCardTokenFinancialTransactionsFinancialTransactionToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  params2: Parameters<ReturnType<typeof client.v1.cards>['financial_transactions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardsCardTokenFinancialTransactionsFinancialTransactionTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .cards(params)
          .financial_transactions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CardsCardTokenFinancialTransactionsFinancialTransactionToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  params2: Parameters<ReturnType<typeof client.v1.cards>['financial_transactions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardsCardTokenFinancialTransactionsFinancialTransactionTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.cards>['financial_transactions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .cards(params)
          .financial_transactions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CardsCardTokenProvisionKey() {
  return ['v1', '/v1/cards/{card_token}/provision', 'POST'] as const
}

export function usePostV1CardsCardTokenProvision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['provision']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['provision']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.cards>['provision']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.cards>['provision']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CardsCardTokenProvisionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['provision']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.cards>['provision']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.cards>['provision']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.cards>['provision']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['provision']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.cards(params).provision.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CardsCardTokenWebProvisionKey() {
  return ['v1', '/v1/cards/{card_token}/web_provision', 'POST'] as const
}

export function usePostV1CardsCardTokenWebProvision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['web_provision']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['web_provision']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.cards>['web_provision']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.cards>['web_provision']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CardsCardTokenWebProvisionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['web_provision']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.cards>['web_provision']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.cards>['web_provision']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.cards>['web_provision']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['web_provision']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .cards(params)
          .web_provision.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CardsCardTokenReissueKey() {
  return ['v1', '/v1/cards/{card_token}/reissue', 'POST'] as const
}

export function usePostV1CardsCardTokenReissue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['reissue']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['reissue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.cards>['reissue']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.cards>['reissue']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CardsCardTokenReissueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['reissue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.cards>['reissue']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.cards>['reissue']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.cards>['reissue']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['reissue']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.cards(params).reissue.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CardsCardTokenRenewKey() {
  return ['v1', '/v1/cards/{card_token}/renew', 'POST'] as const
}

export function usePostV1CardsCardTokenRenew<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['renew']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['renew']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.cards>['renew']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.cards>['renew']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CardsCardTokenRenewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['renew']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.cards>['renew']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.cards>['renew']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.cards>['renew']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['renew']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.cards(params).renew.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CardsCardTokenReassignAccountKey() {
  return ['v1', '/v1/cards/{card_token}/reassign_account', 'POST'] as const
}

export function usePostV1CardsCardTokenReassignAccount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['reassign_account']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['reassign_account']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.cards>['reassign_account']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.cards>['reassign_account']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CardsCardTokenReassignAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['reassign_account']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.cards>['reassign_account']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.cards>['reassign_account']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.cards>['reassign_account']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['reassign_account']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .cards(params)
          .reassign_account.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CardsCardTokenConvertPhysicalKey() {
  return ['v1', '/v1/cards/{card_token}/convert_physical', 'POST'] as const
}

export function usePostV1CardsCardTokenConvertPhysical<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['convert_physical']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['convert_physical']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.cards>['convert_physical']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.cards>['convert_physical']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CardsCardTokenConvertPhysicalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['convert_physical']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.cards>['convert_physical']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.cards>['convert_physical']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.cards>['convert_physical']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['convert_physical']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .cards(params)
          .convert_physical.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CardsCardTokenSpendLimitsKey(
  params: Parameters<typeof client.v1.cards>[0],
) {
  return ['v1', '/v1/cards/{card_token}/spend_limits', params] as const
}

export function useGetV1CardsCardTokenSpendLimits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['spend_limits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['spend_limits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.cards>['spend_limits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardsCardTokenSpendLimitsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['spend_limits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.cards(params).spend_limits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CardsCardTokenSpendLimits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['spend_limits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['spend_limits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.cards>['spend_limits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardsCardTokenSpendLimitsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['spend_limits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.cards(params).spend_limits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CardsCardTokenEmbedKey() {
  return ['v1', '/v1/cards/{card_token}/embed', 'POST'] as const
}

export function usePostV1CardsCardTokenEmbed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['embed']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['embed']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.cards>['embed']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.cards>['embed']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CardsCardTokenEmbedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['embed']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.cards>['embed']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.cards>['embed']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.cards>['embed']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['embed']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.cards(params).embed.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CardAuthorizationsEventTokenChallengeResponseKey() {
  return ['v1', '/v1/card_authorizations/{event_token}/challenge_response', 'POST'] as const
}

export function usePostV1CardAuthorizationsEventTokenChallengeResponse<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.card_authorizations>['challenge_response']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.card_authorizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.card_authorizations>['challenge_response']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.card_authorizations>['challenge_response']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.card_authorizations>['challenge_response']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CardAuthorizationsEventTokenChallengeResponseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.card_authorizations>['challenge_response']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.card_authorizations>['challenge_response']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.card_authorizations>['challenge_response']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.card_authorizations>['challenge_response']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.card_authorizations>['challenge_response']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .card_authorizations(params)
          .challenge_response.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CardBulkOrdersKey(
  options?: Parameters<typeof client.v1.card_bulk_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/card_bulk_orders', keyArgs] as const
}

export function useGetV1CardBulkOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.card_bulk_orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.card_bulk_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.card_bulk_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardBulkOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.card_bulk_orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.card_bulk_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CardBulkOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.card_bulk_orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.card_bulk_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.card_bulk_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardBulkOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.card_bulk_orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.card_bulk_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CardBulkOrdersKey() {
  return ['v1', '/v1/card_bulk_orders', 'POST'] as const
}

export function usePostV1CardBulkOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.card_bulk_orders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.card_bulk_orders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.card_bulk_orders.post>[0]
      options?: Parameters<typeof client.v1.card_bulk_orders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CardBulkOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.card_bulk_orders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.card_bulk_orders.post>[0]
        options?: Parameters<typeof client.v1.card_bulk_orders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.card_bulk_orders.post>[0]
            options?: Parameters<typeof client.v1.card_bulk_orders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.card_bulk_orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CardBulkOrdersBulkOrderTokenKey(
  params: Parameters<typeof client.v1.card_bulk_orders>[0],
) {
  return ['v1', '/v1/card_bulk_orders/{bulk_order_token}', params] as const
}

export function useGetV1CardBulkOrdersBulkOrderToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.card_bulk_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.card_bulk_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.card_bulk_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.card_bulk_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardBulkOrdersBulkOrderTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.card_bulk_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.card_bulk_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CardBulkOrdersBulkOrderToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.card_bulk_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.card_bulk_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.card_bulk_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.card_bulk_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CardBulkOrdersBulkOrderTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.card_bulk_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.card_bulk_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1CardBulkOrdersBulkOrderTokenKey() {
  return ['v1', '/v1/card_bulk_orders/{bulk_order_token}', 'PATCH'] as const
}

export function usePatchV1CardBulkOrdersBulkOrderToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.card_bulk_orders>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.card_bulk_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.card_bulk_orders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.card_bulk_orders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.card_bulk_orders>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1CardBulkOrdersBulkOrderTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.card_bulk_orders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.card_bulk_orders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.card_bulk_orders>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.card_bulk_orders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.card_bulk_orders>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .card_bulk_orders(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DigitalCardArtKey(
  options?: Parameters<typeof client.v1.digital_card_art.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/digital_card_art', keyArgs] as const
}

export function useGetV1DigitalCardArt<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.digital_card_art.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.digital_card_art.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.digital_card_art.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DigitalCardArtKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.digital_card_art.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.digital_card_art.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DigitalCardArt<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.digital_card_art.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.digital_card_art.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.digital_card_art.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DigitalCardArtKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.digital_card_art.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.digital_card_art.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1DigitalCardArtDigitalCardArtTokenKey(
  params: Parameters<typeof client.v1.digital_card_art>[0],
) {
  return ['v1', '/v1/digital_card_art/{digital_card_art_token}', params] as const
}

export function useGetV1DigitalCardArtDigitalCardArtToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.digital_card_art>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.digital_card_art>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.digital_card_art>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.digital_card_art>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DigitalCardArtDigitalCardArtTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.digital_card_art>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.digital_card_art(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DigitalCardArtDigitalCardArtToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.digital_card_art>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.digital_card_art>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.digital_card_art>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.digital_card_art>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DigitalCardArtDigitalCardArtTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.digital_card_art>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.digital_card_art(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1DisputesKey(options?: Parameters<typeof client.v1.disputes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/disputes', keyArgs] as const
}

export function useGetV1Disputes<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.disputes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.disputes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.disputes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DisputesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.disputes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.disputes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Disputes<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.disputes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.disputes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.disputes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DisputesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.disputes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.disputes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DisputesKey() {
  return ['v1', '/v1/disputes', 'POST'] as const
}

export function usePostV1Disputes<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.disputes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.disputes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.disputes.post>[0]
      options?: Parameters<typeof client.v1.disputes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DisputesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.disputes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.disputes.post>[0]
        options?: Parameters<typeof client.v1.disputes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.disputes.post>[0]
            options?: Parameters<typeof client.v1.disputes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.disputes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DisputesDisputeTokenKey(params: Parameters<typeof client.v1.disputes>[0]) {
  return ['v1', '/v1/disputes/{dispute_token}', params] as const
}

export function useGetV1DisputesDisputeToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.disputes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.disputes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DisputesDisputeTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.disputes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DisputesDisputeToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.disputes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.disputes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DisputesDisputeTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.disputes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1DisputesDisputeTokenKey() {
  return ['v1', '/v1/disputes/{dispute_token}', 'DELETE'] as const
}

export function useDeleteV1DisputesDisputeToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.disputes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.disputes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1DisputesDisputeTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.disputes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.disputes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.disputes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.disputes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.disputes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1DisputesDisputeTokenKey() {
  return ['v1', '/v1/disputes/{dispute_token}', 'PATCH'] as const
}

export function usePatchV1DisputesDisputeToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.disputes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.disputes>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1DisputesDisputeTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.disputes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.disputes>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.disputes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.disputes>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.disputes(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DisputesDisputeTokenEvidencesKey(
  params: Parameters<typeof client.v1.disputes>[0],
  options?: Parameters<ReturnType<typeof client.v1.disputes>['evidences']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/disputes/{dispute_token}/evidences', params, keyArgs] as const
}

export function useGetV1DisputesDisputeTokenEvidences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.disputes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.disputes>['evidences']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DisputesDisputeTokenEvidencesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.disputes(params).evidences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DisputesDisputeTokenEvidences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.disputes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.disputes>['evidences']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DisputesDisputeTokenEvidencesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.disputes(params).evidences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DisputesDisputeTokenEvidencesKey() {
  return ['v1', '/v1/disputes/{dispute_token}/evidences', 'POST'] as const
}

export function usePostV1DisputesDisputeTokenEvidences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.disputes>['evidences']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.disputes>['evidences']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DisputesDisputeTokenEvidencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.disputes>['evidences']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.disputes>['evidences']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.disputes>['evidences']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.disputes>['evidences']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .disputes(params)
          .evidences.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DisputesDisputeTokenEvidencesEvidenceTokenKey(
  params: Parameters<typeof client.v1.disputes>[0],
  params2: Parameters<ReturnType<typeof client.v1.disputes>['evidences']>[0],
) {
  return ['v1', '/v1/disputes/{dispute_token}/evidences/{evidence_token}', params, params2] as const
}

export function useGetV1DisputesDisputeTokenEvidencesEvidenceToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.disputes>[0],
  params2: Parameters<ReturnType<typeof client.v1.disputes>['evidences']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DisputesDisputeTokenEvidencesEvidenceTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .disputes(params)
          .evidences(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DisputesDisputeTokenEvidencesEvidenceToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.disputes>[0],
  params2: Parameters<ReturnType<typeof client.v1.disputes>['evidences']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DisputesDisputeTokenEvidencesEvidenceTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .disputes(params)
          .evidences(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1DisputesDisputeTokenEvidencesEvidenceTokenKey() {
  return ['v1', '/v1/disputes/{dispute_token}/evidences/{evidence_token}', 'DELETE'] as const
}

export function useDeleteV1DisputesDisputeTokenEvidencesEvidenceToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.disputes>[0],
  params2: Parameters<ReturnType<typeof client.v1.disputes>['evidences']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1DisputesDisputeTokenEvidencesEvidenceTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.disputes>['evidences']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .disputes(params)
          .evidences(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EmbedCardKey(options: Parameters<typeof client.v1.embed.card.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/embed/card', keyArgs] as const
}

export function useGetV1EmbedCard<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.embed.card.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.embed.card.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.embed.card.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmbedCardKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.embed.card.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.embed.card.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmbedCard<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.embed.card.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.embed.card.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.embed.card.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmbedCardKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.embed.card.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.embed.card.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1EmbedKey(options: Parameters<typeof client.v1.embed.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/embed', keyArgs] as const
}

export function useGetV1Embed<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.embed.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.embed.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.embed.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmbedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.embed.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.embed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Embed<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.embed.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.embed.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.embed.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmbedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.embed.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.embed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FraudTransactionsTransactionTokenKey(
  params: Parameters<typeof client.v1.fraud.transactions>[0],
) {
  return ['v1', '/v1/fraud/transactions/{transaction_token}', params] as const
}

export function useGetV1FraudTransactionsTransactionToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.fraud.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.fraud.transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.fraud.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.fraud.transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FraudTransactionsTransactionTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.fraud.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.fraud.transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FraudTransactionsTransactionToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.fraud.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.fraud.transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.fraud.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.fraud.transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FraudTransactionsTransactionTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.fraud.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.fraud.transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1FraudTransactionsTransactionTokenKey() {
  return ['v1', '/v1/fraud/transactions/{transaction_token}', 'POST'] as const
}

export function usePostV1FraudTransactionsTransactionToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.fraud.transactions>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.fraud.transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.fraud.transactions>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.fraud.transactions>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.fraud.transactions>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FraudTransactionsTransactionTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.fraud.transactions>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.fraud.transactions>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.fraud.transactions>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.fraud.transactions>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.fraud.transactions>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.fraud
          .transactions(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TransactionsTransactionTokenEnhancedCommercialDataKey(
  params: Parameters<typeof client.v1.transactions>[0],
) {
  return ['v1', '/v1/transactions/{transaction_token}/enhanced_commercial_data', params] as const
}

export function useGetV1TransactionsTransactionTokenEnhancedCommercialData<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transactions>['enhanced_commercial_data']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transactions>['enhanced_commercial_data']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.transactions>['enhanced_commercial_data']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionsTransactionTokenEnhancedCommercialDataKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transactions>['enhanced_commercial_data']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .transactions(params)
          .enhanced_commercial_data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TransactionsTransactionTokenEnhancedCommercialData<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transactions>['enhanced_commercial_data']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transactions>['enhanced_commercial_data']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.transactions>['enhanced_commercial_data']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionsTransactionTokenEnhancedCommercialDataKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transactions>['enhanced_commercial_data']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .transactions(params)
          .enhanced_commercial_data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TransactionsTransactionTokenExpireAuthorizationKey() {
  return ['v1', '/v1/transactions/{transaction_token}/expire_authorization', 'POST'] as const
}

export function usePostV1TransactionsTransactionTokenExpireAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transactions>['expire_authorization']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transactions>['expire_authorization']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.transactions>['expire_authorization']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.transactions>['expire_authorization']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TransactionsTransactionTokenExpireAuthorizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transactions>['expire_authorization']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.transactions>['expire_authorization']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.transactions>['expire_authorization']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v1.transactions>['expire_authorization']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.transactions>['expire_authorization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .transactions(params)
          .expire_authorization.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TransactionsTransactionTokenRouteKey() {
  return ['v1', '/v1/transactions/{transaction_token}/route', 'POST'] as const
}

export function usePostV1TransactionsTransactionTokenRoute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['route']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['route']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.transactions>['route']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.transactions>['route']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TransactionsTransactionTokenRouteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['route']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.transactions>['route']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.transactions>['route']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.transactions>['route']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.transactions>['route']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .transactions(params)
          .route.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TransactionsEventsEventTokenEnhancedCommercialDataKey(
  params: Parameters<typeof client.v1.transactions.events>[0],
) {
  return ['v1', '/v1/transactions/events/{event_token}/enhanced_commercial_data', params] as const
}

export function useGetV1TransactionsEventsEventTokenEnhancedCommercialData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.transactions.events>['enhanced_commercial_data']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.transactions.events>['enhanced_commercial_data']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.transactions.events>['enhanced_commercial_data']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionsEventsEventTokenEnhancedCommercialDataKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.transactions.events>['enhanced_commercial_data']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transactions
          .events(params)
          .enhanced_commercial_data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TransactionsEventsEventTokenEnhancedCommercialData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.transactions.events>['enhanced_commercial_data']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.transactions.events>['enhanced_commercial_data']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.transactions.events>['enhanced_commercial_data']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionsEventsEventTokenEnhancedCommercialDataKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.transactions.events>['enhanced_commercial_data']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transactions
          .events(params)
          .enhanced_commercial_data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1EventSubscriptionsKey(
  options?: Parameters<typeof client.v1.event_subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/event_subscriptions', keyArgs] as const
}

export function useGetV1EventSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.event_subscriptions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.event_subscriptions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.event_subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EventSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.event_subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.event_subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EventSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.event_subscriptions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.event_subscriptions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.event_subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EventSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.event_subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.event_subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1EventSubscriptionsKey() {
  return ['v1', '/v1/event_subscriptions', 'POST'] as const
}

export function usePostV1EventSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.event_subscriptions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.event_subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.event_subscriptions.post>[0]
      options?: Parameters<typeof client.v1.event_subscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EventSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.event_subscriptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.event_subscriptions.post>[0]
        options?: Parameters<typeof client.v1.event_subscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.event_subscriptions.post>[0]
            options?: Parameters<typeof client.v1.event_subscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.event_subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EventSubscriptionsEventSubscriptionTokenKey(
  params: Parameters<typeof client.v1.event_subscriptions>[0],
) {
  return ['v1', '/v1/event_subscriptions/{event_subscription_token}', params] as const
}

export function useGetV1EventSubscriptionsEventSubscriptionToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.event_subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EventSubscriptionsEventSubscriptionTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.event_subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EventSubscriptionsEventSubscriptionToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.event_subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EventSubscriptionsEventSubscriptionTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.event_subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1EventSubscriptionsEventSubscriptionTokenKey() {
  return ['v1', '/v1/event_subscriptions/{event_subscription_token}', 'DELETE'] as const
}

export function useDeleteV1EventSubscriptionsEventSubscriptionToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.event_subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.event_subscriptions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1EventSubscriptionsEventSubscriptionTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.event_subscriptions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.event_subscriptions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .event_subscriptions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1EventSubscriptionsEventSubscriptionTokenKey() {
  return ['v1', '/v1/event_subscriptions/{event_subscription_token}', 'PATCH'] as const
}

export function usePatchV1EventSubscriptionsEventSubscriptionToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.event_subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.event_subscriptions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1EventSubscriptionsEventSubscriptionTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.event_subscriptions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.event_subscriptions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .event_subscriptions(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EventSubscriptionsEventSubscriptionTokenAttemptsKey(
  params: Parameters<typeof client.v1.event_subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['attempts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/event_subscriptions/{event_subscription_token}/attempts',
    params,
    keyArgs,
  ] as const
}

export function useGetV1EventSubscriptionsEventSubscriptionTokenAttempts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.event_subscriptions>['attempts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.event_subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['attempts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['attempts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EventSubscriptionsEventSubscriptionTokenAttemptsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['attempts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .event_subscriptions(params)
          .attempts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EventSubscriptionsEventSubscriptionTokenAttempts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.event_subscriptions>['attempts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.event_subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['attempts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['attempts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EventSubscriptionsEventSubscriptionTokenAttemptsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['attempts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .event_subscriptions(params)
          .attempts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1EventSubscriptionsEventSubscriptionTokenRecoverKey() {
  return ['v1', '/v1/event_subscriptions/{event_subscription_token}/recover', 'POST'] as const
}

export function usePostV1EventSubscriptionsEventSubscriptionTokenRecover<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.event_subscriptions>['recover']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.event_subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['recover']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.event_subscriptions>['recover']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['recover']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EventSubscriptionsEventSubscriptionTokenRecoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['recover']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.event_subscriptions>['recover']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['recover']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.event_subscriptions>['recover']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.event_subscriptions>['recover']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .event_subscriptions(params)
          .recover.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1EventSubscriptionsEventSubscriptionTokenReplayMissingKey() {
  return [
    'v1',
    '/v1/event_subscriptions/{event_subscription_token}/replay_missing',
    'POST',
  ] as const
}

export function usePostV1EventSubscriptionsEventSubscriptionTokenReplayMissing<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.event_subscriptions>['replay_missing']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.event_subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.event_subscriptions>['replay_missing']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.event_subscriptions>['replay_missing']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.event_subscriptions>['replay_missing']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EventSubscriptionsEventSubscriptionTokenReplayMissingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.event_subscriptions>['replay_missing']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.event_subscriptions>['replay_missing']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.event_subscriptions>['replay_missing']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v1.event_subscriptions>['replay_missing']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.event_subscriptions>['replay_missing']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .event_subscriptions(params)
          .replay_missing.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EventSubscriptionsEventSubscriptionTokenSecretKey(
  params: Parameters<typeof client.v1.event_subscriptions>[0],
) {
  return ['v1', '/v1/event_subscriptions/{event_subscription_token}/secret', params] as const
}

export function useGetV1EventSubscriptionsEventSubscriptionTokenSecret<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['secret']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.event_subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['secret']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['secret']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EventSubscriptionsEventSubscriptionTokenSecretKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['secret']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .event_subscriptions(params)
          .secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EventSubscriptionsEventSubscriptionTokenSecret<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['secret']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.event_subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['secret']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.event_subscriptions>['secret']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EventSubscriptionsEventSubscriptionTokenSecretKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.event_subscriptions>['secret']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .event_subscriptions(params)
          .secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1EventSubscriptionsEventSubscriptionTokenSecretRotateKey() {
  return ['v1', '/v1/event_subscriptions/{event_subscription_token}/secret/rotate', 'POST'] as const
}

export function usePostV1EventSubscriptionsEventSubscriptionTokenSecretRotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.event_subscriptions>['secret']['rotate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.event_subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.event_subscriptions>['secret']['rotate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.event_subscriptions>['secret']['rotate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.event_subscriptions>['secret']['rotate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EventSubscriptionsEventSubscriptionTokenSecretRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.event_subscriptions>['secret']['rotate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.event_subscriptions>['secret']['rotate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.event_subscriptions>['secret']['rotate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v1.event_subscriptions>['secret']['rotate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.event_subscriptions>['secret']['rotate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .event_subscriptions(params)
          .secret.rotate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EventsKey(options?: Parameters<typeof client.v1.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/events', keyArgs] as const
}

export function useGetV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1EventsEventTokenKey(params: Parameters<typeof client.v1.events>[0]) {
  return ['v1', '/v1/events/{event_token}', params] as const
}

export function useGetV1EventsEventToken<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EventsEventTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EventsEventToken<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EventsEventTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1EventsEventTokenAttemptsKey(
  params: Parameters<typeof client.v1.events>[0],
  options?: Parameters<ReturnType<typeof client.v1.events>['attempts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/events/{event_token}/attempts', params, keyArgs] as const
}

export function useGetV1EventsEventTokenAttempts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.events>['attempts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.events>['attempts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.events>['attempts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EventsEventTokenAttemptsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.events>['attempts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.events(params).attempts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EventsEventTokenAttempts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.events>['attempts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.events>['attempts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.events>['attempts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EventsEventTokenAttemptsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.events>['attempts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.events(params).attempts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1EventsEventTokenEventSubscriptionsEventSubscriptionTokenResendKey() {
  return [
    'v1',
    '/v1/events/{event_token}/event_subscriptions/{event_subscription_token}/resend',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v1.events>[0],
  params2: Parameters<ReturnType<typeof client.v1.events>['event_subscriptions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.events>['event_subscriptions']>['resend']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.events>['event_subscriptions']>['resend']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.events>['event_subscriptions']>['resend']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1EventsEventTokenEventSubscriptionsEventSubscriptionTokenResendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.events>['event_subscriptions']>['resend']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.events>['event_subscriptions']>['resend']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.events>['event_subscriptions']>['resend']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1
          .events(params)
          .event_subscriptions(params2)
          .resend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BlockchainRecipientsKey() {
  return ['v1', '/v1/blockchain_recipients', 'POST'] as const
}

export function usePostV1BlockchainRecipients<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.blockchain_recipients.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.blockchain_recipients.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.blockchain_recipients.post>[0]
      options?: Parameters<typeof client.v1.blockchain_recipients.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BlockchainRecipientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.blockchain_recipients.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.blockchain_recipients.post>[0]
        options?: Parameters<typeof client.v1.blockchain_recipients.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.blockchain_recipients.post>[0]
            options?: Parameters<typeof client.v1.blockchain_recipients.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.blockchain_recipients.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BlockchainRecipientsBlockchainRecipientTokenKey(
  params: Parameters<typeof client.v1.blockchain_recipients>[0],
) {
  return ['v1', '/v1/blockchain_recipients/{blockchain_recipient_token}', params] as const
}

export function useGetV1BlockchainRecipientsBlockchainRecipientToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.blockchain_recipients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.blockchain_recipients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.blockchain_recipients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.blockchain_recipients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BlockchainRecipientsBlockchainRecipientTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.blockchain_recipients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.blockchain_recipients(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BlockchainRecipientsBlockchainRecipientToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.blockchain_recipients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.blockchain_recipients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.blockchain_recipients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.blockchain_recipients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BlockchainRecipientsBlockchainRecipientTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.blockchain_recipients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.blockchain_recipients(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ExternalBankAccountsKey(
  options?: Parameters<typeof client.v1.external_bank_accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/external_bank_accounts', keyArgs] as const
}

export function useGetV1ExternalBankAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.external_bank_accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.external_bank_accounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.external_bank_accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExternalBankAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.external_bank_accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.external_bank_accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ExternalBankAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.external_bank_accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.external_bank_accounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.external_bank_accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExternalBankAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.external_bank_accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.external_bank_accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ExternalBankAccountsKey() {
  return ['v1', '/v1/external_bank_accounts', 'POST'] as const
}

export function usePostV1ExternalBankAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.external_bank_accounts.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.external_bank_accounts.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.external_bank_accounts.post>[0]
      options?: Parameters<typeof client.v1.external_bank_accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ExternalBankAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.external_bank_accounts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.external_bank_accounts.post>[0]
        options?: Parameters<typeof client.v1.external_bank_accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.external_bank_accounts.post>[0]
            options?: Parameters<typeof client.v1.external_bank_accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.external_bank_accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ExternalBankAccountsExternalBankAccountTokenKey(
  params: Parameters<typeof client.v1.external_bank_accounts>[0],
) {
  return ['v1', '/v1/external_bank_accounts/{external_bank_account_token}', params] as const
}

export function useGetV1ExternalBankAccountsExternalBankAccountToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.external_bank_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExternalBankAccountsExternalBankAccountTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.external_bank_accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ExternalBankAccountsExternalBankAccountToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.external_bank_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExternalBankAccountsExternalBankAccountTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.external_bank_accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1ExternalBankAccountsExternalBankAccountTokenKey() {
  return ['v1', '/v1/external_bank_accounts/{external_bank_account_token}', 'PATCH'] as const
}

export function usePatchV1ExternalBankAccountsExternalBankAccountToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.external_bank_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ExternalBankAccountsExternalBankAccountTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .external_bank_accounts(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ExternalBankAccountsExternalBankAccountTokenMicroDepositsKey() {
  return [
    'v1',
    '/v1/external_bank_accounts/{external_bank_account_token}/micro_deposits',
    'POST',
  ] as const
}

export function usePostV1ExternalBankAccountsExternalBankAccountTokenMicroDeposits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['micro_deposits']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.external_bank_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['micro_deposits']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['micro_deposits']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['micro_deposits']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1ExternalBankAccountsExternalBankAccountTokenMicroDepositsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['micro_deposits']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['micro_deposits']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['micro_deposits']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['micro_deposits']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['micro_deposits']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .external_bank_accounts(params)
          .micro_deposits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ExternalBankAccountsExternalBankAccountTokenPauseKey() {
  return ['v1', '/v1/external_bank_accounts/{external_bank_account_token}/pause', 'POST'] as const
}

export function usePostV1ExternalBankAccountsExternalBankAccountTokenPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['pause']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.external_bank_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['pause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['pause']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['pause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ExternalBankAccountsExternalBankAccountTokenPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['pause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['pause']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['pause']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['pause']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['pause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .external_bank_accounts(params)
          .pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ExternalBankAccountsExternalBankAccountTokenRetryMicroDepositsKey() {
  return [
    'v1',
    '/v1/external_bank_accounts/{external_bank_account_token}/retry_micro_deposits',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v1.external_bank_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.external_bank_accounts>['retry_micro_deposits']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['retry_micro_deposits']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['retry_micro_deposits']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1ExternalBankAccountsExternalBankAccountTokenRetryMicroDepositsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.external_bank_accounts>['retry_micro_deposits']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['retry_micro_deposits']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['retry_micro_deposits']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['retry_micro_deposits']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['retry_micro_deposits']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .external_bank_accounts(params)
          .retry_micro_deposits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ExternalBankAccountsExternalBankAccountTokenRetryPrenoteKey() {
  return [
    'v1',
    '/v1/external_bank_accounts/{external_bank_account_token}/retry_prenote',
    'POST',
  ] as const
}

export function usePostV1ExternalBankAccountsExternalBankAccountTokenRetryPrenote<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['retry_prenote']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.external_bank_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['retry_prenote']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['retry_prenote']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['retry_prenote']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ExternalBankAccountsExternalBankAccountTokenRetryPrenoteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['retry_prenote']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['retry_prenote']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['retry_prenote']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['retry_prenote']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['retry_prenote']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .external_bank_accounts(params)
          .retry_prenote.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ExternalBankAccountsExternalBankAccountTokenSetVerificationMethodKey() {
  return [
    'v1',
    '/v1/external_bank_accounts/{external_bank_account_token}/set_verification_method',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v1.external_bank_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.external_bank_accounts>['set_verification_method']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['set_verification_method']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['set_verification_method']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1ExternalBankAccountsExternalBankAccountTokenSetVerificationMethodKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.external_bank_accounts>['set_verification_method']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['set_verification_method']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['set_verification_method']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['set_verification_method']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['set_verification_method']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .external_bank_accounts(params)
          .set_verification_method.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ExternalBankAccountsExternalBankAccountTokenUnpauseKey() {
  return ['v1', '/v1/external_bank_accounts/{external_bank_account_token}/unpause', 'POST'] as const
}

export function usePostV1ExternalBankAccountsExternalBankAccountTokenUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['unpause']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.external_bank_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['unpause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['unpause']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['unpause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ExternalBankAccountsExternalBankAccountTokenUnpauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_bank_accounts>['unpause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.external_bank_accounts>['unpause']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.external_bank_accounts>['unpause']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['unpause']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_bank_accounts>['unpause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .external_bank_accounts(params)
          .unpause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CreditProductsCreditProductTokenExtendedCreditKey(
  params: Parameters<typeof client.v1.credit_products>[0],
) {
  return ['v1', '/v1/credit_products/{credit_product_token}/extended_credit', params] as const
}

export function useGetV1CreditProductsCreditProductTokenExtendedCredit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.credit_products>['extended_credit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.credit_products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.credit_products>['extended_credit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.credit_products>['extended_credit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CreditProductsCreditProductTokenExtendedCreditKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.credit_products>['extended_credit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .credit_products(params)
          .extended_credit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CreditProductsCreditProductTokenExtendedCredit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.credit_products>['extended_credit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.credit_products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.credit_products>['extended_credit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.credit_products>['extended_credit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CreditProductsCreditProductTokenExtendedCreditKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.credit_products>['extended_credit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .credit_products(params)
          .extended_credit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CreditProductsCreditProductTokenPrimeRatesKey(
  params: Parameters<typeof client.v1.credit_products>[0],
  options?: Parameters<ReturnType<typeof client.v1.credit_products>['prime_rates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/credit_products/{credit_product_token}/prime_rates', params, keyArgs] as const
}

export function useGetV1CreditProductsCreditProductTokenPrimeRates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.credit_products>['prime_rates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.credit_products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.credit_products>['prime_rates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.credit_products>['prime_rates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CreditProductsCreditProductTokenPrimeRatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.credit_products>['prime_rates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .credit_products(params)
          .prime_rates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CreditProductsCreditProductTokenPrimeRates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.credit_products>['prime_rates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.credit_products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.credit_products>['prime_rates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.credit_products>['prime_rates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CreditProductsCreditProductTokenPrimeRatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.credit_products>['prime_rates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .credit_products(params)
          .prime_rates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CreditProductsCreditProductTokenPrimeRatesKey() {
  return ['v1', '/v1/credit_products/{credit_product_token}/prime_rates', 'POST'] as const
}

export function usePostV1CreditProductsCreditProductTokenPrimeRates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.credit_products>['prime_rates']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.credit_products>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.credit_products>['prime_rates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.credit_products>['prime_rates']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.credit_products>['prime_rates']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CreditProductsCreditProductTokenPrimeRatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.credit_products>['prime_rates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.credit_products>['prime_rates']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.credit_products>['prime_rates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.credit_products>['prime_rates']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.credit_products>['prime_rates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .credit_products(params)
          .prime_rates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FinancialAccountsKey(
  options?: Parameters<typeof client.v1.financial_accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/financial_accounts', keyArgs] as const
}

export function useGetV1FinancialAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.financial_accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.financial_accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.financial_accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.financial_accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.financial_accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.financial_accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.financial_accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.financial_accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.financial_accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.financial_accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1FinancialAccountsKey() {
  return ['v1', '/v1/financial_accounts', 'POST'] as const
}

export function usePostV1FinancialAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.financial_accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.financial_accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.financial_accounts.post>[0]
      options?: Parameters<typeof client.v1.financial_accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FinancialAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.financial_accounts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.financial_accounts.post>[0]
        options?: Parameters<typeof client.v1.financial_accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.financial_accounts.post>[0]
            options?: Parameters<typeof client.v1.financial_accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.financial_accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
) {
  return ['v1', '/v1/financial_accounts/{financial_account_token}', params] as const
}

export function useGetV1FinancialAccountsFinancialAccountToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.financial_accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.financial_accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1FinancialAccountsFinancialAccountTokenKey() {
  return ['v1', '/v1/financial_accounts/{financial_account_token}', 'PATCH'] as const
}

export function usePatchV1FinancialAccountsFinancialAccountToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.financial_accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1FinancialAccountsFinancialAccountTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.financial_accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.financial_accounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenBalancesKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['balances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/balances',
    params,
    keyArgs,
  ] as const
}

export function useGetV1FinancialAccountsFinancialAccountTokenBalances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['balances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['balances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenBalancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountTokenBalances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['balances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['balances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenBalancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenOpenToBuyKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
) {
  return ['v1', '/v1/financial_accounts/{financial_account_token}/open_to_buy', params] as const
}

export function useGetV1FinancialAccountsFinancialAccountTokenOpenToBuy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['open_to_buy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['open_to_buy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['open_to_buy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenOpenToBuyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['open_to_buy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .open_to_buy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountTokenOpenToBuy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['open_to_buy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['open_to_buy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['open_to_buy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenOpenToBuyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['open_to_buy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .open_to_buy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenCreditConfigurationKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
) {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/credit_configuration',
    params,
  ] as const
}

export function useGetV1FinancialAccountsFinancialAccountTokenCreditConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenCreditConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .credit_configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountTokenCreditConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenCreditConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .credit_configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1FinancialAccountsFinancialAccountTokenCreditConfigurationKey() {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/credit_configuration',
    'PATCH',
  ] as const
}

export function usePatchV1FinancialAccountsFinancialAccountTokenCreditConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchV1FinancialAccountsFinancialAccountTokenCreditConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.financial_accounts>['credit_configuration']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .credit_configuration.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenFinancialTransactionsKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.financial_accounts>['financial_transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/financial_transactions',
    params,
    keyArgs,
  ] as const
}

export function useGetV1FinancialAccountsFinancialAccountTokenFinancialTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['financial_transactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['financial_transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.financial_accounts>['financial_transactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenFinancialTransactionsKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['financial_transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .financial_transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountTokenFinancialTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['financial_transactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['financial_transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.financial_accounts>['financial_transactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenFinancialTransactionsKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['financial_transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .financial_transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenFinancialTransactionsFinancialTransactionTokenKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['financial_transactions']>[0],
) {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/financial_transactions/{financial_transaction_token}',
    params,
    params2,
  ] as const
}

export function useGetV1FinancialAccountsFinancialAccountTokenFinancialTransactionsFinancialTransactionToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.financial_accounts>['financial_transactions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['financial_transactions']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['financial_transactions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenFinancialTransactionsFinancialTransactionTokenKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .financial_transactions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountTokenFinancialTransactionsFinancialTransactionToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.financial_accounts>['financial_transactions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['financial_transactions']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['financial_transactions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenFinancialTransactionsFinancialTransactionTokenKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .financial_transactions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1FinancialAccountsFinancialAccountTokenRegisterAccountNumberKey() {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/register_account_number',
    'POST',
  ] as const
}

export function usePostV1FinancialAccountsFinancialAccountTokenRegisterAccountNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['register_account_number']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['register_account_number']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.financial_accounts>['register_account_number']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.financial_accounts>['register_account_number']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1FinancialAccountsFinancialAccountTokenRegisterAccountNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['register_account_number']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.financial_accounts>['register_account_number']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.financial_accounts>['register_account_number']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.financial_accounts>['register_account_number']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.financial_accounts>['register_account_number']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .register_account_number.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenHoldsKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['holds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/financial_accounts/{financial_account_token}/holds', params, keyArgs] as const
}

export function useGetV1FinancialAccountsFinancialAccountTokenHolds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['holds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['holds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['holds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenHoldsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['holds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.financial_accounts(params).holds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountTokenHolds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['holds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['holds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['holds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenHoldsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['holds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.financial_accounts(params).holds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1FinancialAccountsFinancialAccountTokenHoldsKey() {
  return ['v1', '/v1/financial_accounts/{financial_account_token}/holds', 'POST'] as const
}

export function usePostV1FinancialAccountsFinancialAccountTokenHolds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['holds']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['holds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.financial_accounts>['holds']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['holds']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FinancialAccountsFinancialAccountTokenHoldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['holds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.financial_accounts>['holds']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['holds']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.financial_accounts>['holds']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.financial_accounts>['holds']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .holds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1HoldsHoldTokenKey(params: Parameters<typeof client.v1.holds>[0]) {
  return ['v1', '/v1/holds/{hold_token}', params] as const
}

export function useGetV1HoldsHoldToken<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.holds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.holds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.holds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.holds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1HoldsHoldTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.holds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.holds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1HoldsHoldToken<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.holds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.holds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.holds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.holds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1HoldsHoldTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.holds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.holds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1HoldsHoldTokenVoidKey() {
  return ['v1', '/v1/holds/{hold_token}/void', 'POST'] as const
}

export function usePostV1HoldsHoldTokenVoid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.holds>['void']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.holds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.holds>['void']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.holds>['void']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.holds>['void']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HoldsHoldTokenVoidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.holds>['void']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.holds>['void']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.holds>['void']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.holds>['void']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.holds>['void']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.holds(params).void.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenStatementsKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['statements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/statements',
    params,
    keyArgs,
  ] as const
}

export function useGetV1FinancialAccountsFinancialAccountTokenStatements<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['statements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenStatementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .statements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountTokenStatements<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['statements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenStatementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .statements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['statements']>[0],
) {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/statements/{statement_token}',
    params,
    params2,
  ] as const
}

export function useGetV1FinancialAccountsFinancialAccountTokenStatementsStatementToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['statements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .statements(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountTokenStatementsStatementToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['statements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .statements(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenLineItemsKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['statements']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['line_items']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/statements/{statement_token}/line_items',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenLineItems<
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
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['statements']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['line_items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenLineItemsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .statements(params2)
          .line_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenLineItems<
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
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['statements']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['statements']>['line_items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenStatementsStatementTokenLineItemsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .statements(params2)
          .line_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenLoanTapesKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/loan_tapes',
    params,
    keyArgs,
  ] as const
}

export function useGetV1FinancialAccountsFinancialAccountTokenLoanTapes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenLoanTapesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .loan_tapes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountTokenLoanTapes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenLoanTapesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .loan_tapes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenLoanTapesLoanTapeTokenKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>[0],
) {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/loan_tapes/{loan_tape_token}',
    params,
    params2,
  ] as const
}

export function useGetV1FinancialAccountsFinancialAccountTokenLoanTapesLoanTapeToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenLoanTapesLoanTapeTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .loan_tapes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountTokenLoanTapesLoanTapeToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenLoanTapesLoanTapeTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tapes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .loan_tapes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenLoanTapeConfigurationKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
) {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/loan_tape_configuration',
    params,
  ] as const
}

export function useGetV1FinancialAccountsFinancialAccountTokenLoanTapeConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tape_configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['loan_tape_configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.financial_accounts>['loan_tape_configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenLoanTapeConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['loan_tape_configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .loan_tape_configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountTokenLoanTapeConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['loan_tape_configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['loan_tape_configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.financial_accounts>['loan_tape_configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenLoanTapeConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['loan_tape_configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .loan_tape_configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenInstallmentPlansKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.financial_accounts>['installment_plans']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/installment_plans',
    params,
    keyArgs,
  ] as const
}

export function useGetV1FinancialAccountsFinancialAccountTokenInstallmentPlans<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.financial_accounts>['installment_plans']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenInstallmentPlansKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .installment_plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountTokenInstallmentPlans<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.financial_accounts>['installment_plans']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenInstallmentPlansKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .installment_plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>[0],
) {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/installment_plans/{installment_plan_token}',
    params,
    params2,
  ] as const
}

export function useGetV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .installment_plans(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .installment_plans(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatements<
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
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.financial_accounts>['installment_plans']
      >['statements']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .installment_plans(params2)
          .statements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatements<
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
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.financial_accounts>['installment_plans']
      >['statements']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .installment_plans(params2)
          .statements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsStatementTokenKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['statements']
  >[0],
) {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/installment_plans/{installment_plan_token}/statements/{statement_token}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsStatementToken<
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
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['statements']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.financial_accounts>['installment_plans']
        >['statements']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsStatementTokenKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .installment_plans(params2)
          .statements(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsStatementToken<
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
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.financial_accounts>['installment_plans']>['statements']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.financial_accounts>['installment_plans']
        >['statements']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenInstallmentPlansInstallmentPlanTokenStatementsStatementTokenKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .installment_plans(params2)
          .statements(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenInterestTierScheduleKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/interest_tier_schedule',
    params,
    keyArgs,
  ] as const
}

export function useGetV1FinancialAccountsFinancialAccountTokenInterestTierSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenInterestTierScheduleKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .interest_tier_schedule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountTokenInterestTierSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenInterestTierScheduleKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .interest_tier_schedule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1FinancialAccountsFinancialAccountTokenInterestTierScheduleKey() {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/interest_tier_schedule',
    'POST',
  ] as const
}

export function usePostV1FinancialAccountsFinancialAccountTokenInterestTierSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1FinancialAccountsFinancialAccountTokenInterestTierScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .interest_tier_schedule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateKey(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>[0],
) {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/interest_tier_schedule/{effective_date}',
    params,
    params2,
  ] as const
}

export function useGetV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .interest_tier_schedule(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .interest_tier_schedule(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateKey() {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/interest_tier_schedule/{effective_date}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .interest_tier_schedule(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateKey() {
  return [
    'v1',
    '/v1/financial_accounts/{financial_account_token}/interest_tier_schedule/{effective_date}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.financial_accounts>['interest_tier_schedule']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV1FinancialAccountsFinancialAccountTokenInterestTierScheduleEffectiveDateKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .interest_tier_schedule(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1FinancialAccountsFinancialAccountTokenUpdateStatusKey() {
  return ['v1', '/v1/financial_accounts/{financial_account_token}/update_status', 'POST'] as const
}

export function usePostV1FinancialAccountsFinancialAccountTokenUpdateStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.financial_accounts>['update_status']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.financial_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.financial_accounts>['update_status']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.financial_accounts>['update_status']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.financial_accounts>['update_status']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FinancialAccountsFinancialAccountTokenUpdateStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.financial_accounts>['update_status']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.financial_accounts>['update_status']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.financial_accounts>['update_status']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.financial_accounts>['update_status']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.financial_accounts>['update_status']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .financial_accounts(params)
          .update_status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AccountActivityKey(
  options?: Parameters<typeof client.v1.account_activity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/account_activity', keyArgs] as const
}

export function useGetV1AccountActivity<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account_activity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account_activity.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.account_activity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountActivityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.account_activity.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account_activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountActivity<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account_activity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account_activity.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.account_activity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountActivityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.account_activity.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account_activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AccountActivityTransactionTokenKey(
  params: Parameters<typeof client.v1.account_activity>[0],
) {
  return ['v1', '/v1/account_activity/{transaction_token}', params] as const
}

export function useGetV1AccountActivityTransactionToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_activity>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.account_activity>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.account_activity>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.account_activity>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountActivityTransactionTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.account_activity>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account_activity(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountActivityTransactionToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.account_activity>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.account_activity>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.account_activity>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.account_activity>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountActivityTransactionTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.account_activity>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account_activity(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PaymentsKey(options?: Parameters<typeof client.v1.payments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/payments', keyArgs] as const
}

export function useGetV1Payments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.payments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Payments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.payments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PaymentsKey() {
  return ['v1', '/v1/payments', 'POST'] as const
}

export function usePostV1Payments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.payments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.payments.post>[0]
      options?: Parameters<typeof client.v1.payments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.payments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.payments.post>[0]
        options?: Parameters<typeof client.v1.payments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.payments.post>[0]
            options?: Parameters<typeof client.v1.payments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.payments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PaymentsStablecoinKey() {
  return ['v1', '/v1/payments/stablecoin', 'POST'] as const
}

export function usePostV1PaymentsStablecoin<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.stablecoin.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.payments.stablecoin.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.payments.stablecoin.post>[0]
      options?: Parameters<typeof client.v1.payments.stablecoin.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PaymentsStablecoinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.payments.stablecoin.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.payments.stablecoin.post>[0]
        options?: Parameters<typeof client.v1.payments.stablecoin.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.payments.stablecoin.post>[0]
            options?: Parameters<typeof client.v1.payments.stablecoin.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.payments.stablecoin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PaymentsPaymentTokenKey(params: Parameters<typeof client.v1.payments>[0]) {
  return ['v1', '/v1/payments/{payment_token}', params] as const
}

export function useGetV1PaymentsPaymentToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.payments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentsPaymentTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.payments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PaymentsPaymentToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.payments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentsPaymentTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.payments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PaymentsPaymentTokenRetryKey() {
  return ['v1', '/v1/payments/{payment_token}/retry', 'POST'] as const
}

export function usePostV1PaymentsPaymentTokenRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['retry']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.payments>['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.payments>['retry']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.payments>['retry']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PaymentsPaymentTokenRetryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.payments>['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.payments>['retry']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.payments>['retry']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.payments>['retry']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.payments>['retry']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.payments(params).retry.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PaymentsPaymentTokenReturnKey() {
  return ['v1', '/v1/payments/{payment_token}/return', 'POST'] as const
}

export function usePostV1PaymentsPaymentTokenReturn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['return']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.payments>['return']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.payments>['return']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.payments>['return']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PaymentsPaymentTokenReturnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.payments>['return']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.payments>['return']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.payments>['return']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.payments>['return']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.payments>['return']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.payments(params).return.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ReportsSettlementDetailsReportDateKey(
  params: Parameters<typeof client.v1.reports.settlement.details>[0],
  options?: Parameters<ReturnType<typeof client.v1.reports.settlement.details>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reports/settlement/details/{report_date}', params, keyArgs] as const
}

export function useGetV1ReportsSettlementDetailsReportDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reports.settlement.details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.reports.settlement.details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ReportsSettlementDetailsReportDateKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.reports.settlement
          .details(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ReportsSettlementDetailsReportDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reports.settlement.details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.reports.settlement.details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ReportsSettlementDetailsReportDateKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.reports.settlement
          .details(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ReportsSettlementSummaryReportDateKey(
  params: Parameters<typeof client.v1.reports.settlement.summary>[0],
) {
  return ['v1', '/v1/reports/settlement/summary/{report_date}', params] as const
}

export function useGetV1ReportsSettlementSummaryReportDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.summary>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reports.settlement.summary>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.summary>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.reports.settlement.summary>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ReportsSettlementSummaryReportDateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.summary>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.reports.settlement
          .summary(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ReportsSettlementSummaryReportDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.summary>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reports.settlement.summary>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.summary>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.reports.settlement.summary>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ReportsSettlementSummaryReportDateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.summary>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.reports.settlement
          .summary(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ReportsSettlementNetworkTotalsKey(
  options?: Parameters<typeof client.v1.reports.settlement.network_totals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reports/settlement/network_totals', keyArgs] as const
}

export function useGetV1ReportsSettlementNetworkTotals<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.reports.settlement.network_totals.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.reports.settlement.network_totals.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.reports.settlement.network_totals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ReportsSettlementNetworkTotalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.reports.settlement.network_totals.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.reports.settlement.network_totals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ReportsSettlementNetworkTotals<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.reports.settlement.network_totals.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.reports.settlement.network_totals.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.reports.settlement.network_totals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ReportsSettlementNetworkTotalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.reports.settlement.network_totals.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.reports.settlement.network_totals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ReportsSettlementNetworkTotalsTokenKey(
  params: Parameters<typeof client.v1.reports.settlement.network_totals>[0],
) {
  return ['v1', '/v1/reports/settlement/network_totals/{token}', params] as const
}

export function useGetV1ReportsSettlementNetworkTotalsToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.reports.settlement.network_totals>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reports.settlement.network_totals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.network_totals>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.reports.settlement.network_totals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ReportsSettlementNetworkTotalsTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.network_totals>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.reports.settlement
          .network_totals(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ReportsSettlementNetworkTotalsToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.reports.settlement.network_totals>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reports.settlement.network_totals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.network_totals>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.reports.settlement.network_totals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ReportsSettlementNetworkTotalsTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reports.settlement.network_totals>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.reports.settlement
          .network_totals(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ResponderEndpointsKey(
  options: Parameters<typeof client.v1.responder_endpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/responder_endpoints', keyArgs] as const
}

export function useGetV1ResponderEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.responder_endpoints.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.responder_endpoints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.responder_endpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ResponderEndpointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.responder_endpoints.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.responder_endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ResponderEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.responder_endpoints.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.responder_endpoints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.responder_endpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ResponderEndpointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.responder_endpoints.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.responder_endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ResponderEndpointsKey() {
  return ['v1', '/v1/responder_endpoints', 'POST'] as const
}

export function usePostV1ResponderEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.responder_endpoints.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.responder_endpoints.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.responder_endpoints.post>[0]
      options?: Parameters<typeof client.v1.responder_endpoints.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ResponderEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.responder_endpoints.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.responder_endpoints.post>[0]
        options?: Parameters<typeof client.v1.responder_endpoints.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.responder_endpoints.post>[0]
            options?: Parameters<typeof client.v1.responder_endpoints.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.responder_endpoints.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ResponderEndpointsKey() {
  return ['v1', '/v1/responder_endpoints', 'DELETE'] as const
}

export function useDeleteV1ResponderEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.responder_endpoints.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.responder_endpoints.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.responder_endpoints.delete>[0]
      options: Parameters<typeof client.v1.responder_endpoints.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ResponderEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.responder_endpoints.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.responder_endpoints.delete>[0]
        options: Parameters<typeof client.v1.responder_endpoints.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.responder_endpoints.delete>[0]
            options: Parameters<typeof client.v1.responder_endpoints.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.responder_endpoints.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1IpRangesKey() {
  return ['v1', '/v1/ip_ranges'] as const
}

export function useGetV1IpRanges<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ip_ranges.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.ip_ranges.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.ip_ranges.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1IpRangesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.ip_ranges.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.ip_ranges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1IpRanges<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ip_ranges.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.ip_ranges.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.ip_ranges.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1IpRangesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.ip_ranges.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.ip_ranges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1SimulateAuthorizationAdviceKey() {
  return ['v1', '/v1/simulate/authorization_advice', 'POST'] as const
}

export function usePostV1SimulateAuthorizationAdvice<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.authorization_advice.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.simulate.authorization_advice.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.simulate.authorization_advice.post>[0]
      options?: Parameters<typeof client.v1.simulate.authorization_advice.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SimulateAuthorizationAdviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.simulate.authorization_advice.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.simulate.authorization_advice.post>[0]
        options?: Parameters<typeof client.v1.simulate.authorization_advice.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.simulate.authorization_advice.post>[0]
            options?: Parameters<typeof client.v1.simulate.authorization_advice.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.simulate.authorization_advice.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SimulateAuthorizeKey() {
  return ['v1', '/v1/simulate/authorize', 'POST'] as const
}

export function usePostV1SimulateAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.simulate.authorize.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.simulate.authorize.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.simulate.authorize.post>[0]
      options?: Parameters<typeof client.v1.simulate.authorize.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SimulateAuthorizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.simulate.authorize.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.simulate.authorize.post>[0]
        options?: Parameters<typeof client.v1.simulate.authorize.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.simulate.authorize.post>[0]
            options?: Parameters<typeof client.v1.simulate.authorize.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.simulate.authorize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SimulateClearingKey() {
  return ['v1', '/v1/simulate/clearing', 'POST'] as const
}

export function usePostV1SimulateClearing<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.simulate.clearing.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.simulate.clearing.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.simulate.clearing.post>[0]
      options?: Parameters<typeof client.v1.simulate.clearing.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SimulateClearingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.simulate.clearing.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.simulate.clearing.post>[0]
        options?: Parameters<typeof client.v1.simulate.clearing.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.simulate.clearing.post>[0]
            options?: Parameters<typeof client.v1.simulate.clearing.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.simulate.clearing.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SimulateCreditAuthorizationAdviceKey() {
  return ['v1', '/v1/simulate/credit_authorization_advice', 'POST'] as const
}

export function usePostV1SimulateCreditAuthorizationAdvice<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.credit_authorization_advice.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.simulate.credit_authorization_advice.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.simulate.credit_authorization_advice.post>[0]
      options?: Parameters<typeof client.v1.simulate.credit_authorization_advice.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SimulateCreditAuthorizationAdviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.simulate.credit_authorization_advice.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.simulate.credit_authorization_advice.post>[0]
        options?: Parameters<typeof client.v1.simulate.credit_authorization_advice.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.simulate.credit_authorization_advice.post>[0]
            options?: Parameters<typeof client.v1.simulate.credit_authorization_advice.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.simulate.credit_authorization_advice.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SimulateEventSubscriptionsEventSubscriptionTokenSendExampleKey() {
  return [
    'v1',
    '/v1/simulate/event_subscriptions/{event_subscription_token}/send_example',
    'POST',
  ] as const
}

export function usePostV1SimulateEventSubscriptionsEventSubscriptionTokenSendExample<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.simulate.event_subscriptions>['send_example']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.simulate.event_subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.simulate.event_subscriptions>['send_example']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.simulate.event_subscriptions>['send_example']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.simulate.event_subscriptions>['send_example']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1SimulateEventSubscriptionsEventSubscriptionTokenSendExampleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.simulate.event_subscriptions>['send_example']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.simulate.event_subscriptions>['send_example']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.simulate.event_subscriptions>['send_example']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.simulate.event_subscriptions>['send_example']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.simulate.event_subscriptions>['send_example']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.simulate
          .event_subscriptions(params)
          .send_example.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SimulatePaymentsReceiptKey() {
  return ['v1', '/v1/simulate/payments/receipt', 'POST'] as const
}

export function usePostV1SimulatePaymentsReceipt<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.payments.receipt.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.simulate.payments.receipt.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.simulate.payments.receipt.post>[0]
      options?: Parameters<typeof client.v1.simulate.payments.receipt.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SimulatePaymentsReceiptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.simulate.payments.receipt.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.simulate.payments.receipt.post>[0]
        options?: Parameters<typeof client.v1.simulate.payments.receipt.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.simulate.payments.receipt.post>[0]
            options?: Parameters<typeof client.v1.simulate.payments.receipt.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.simulate.payments.receipt.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SimulatePaymentsReleaseKey() {
  return ['v1', '/v1/simulate/payments/release', 'POST'] as const
}

export function usePostV1SimulatePaymentsRelease<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.payments.release.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.simulate.payments.release.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.simulate.payments.release.post>[0]
      options?: Parameters<typeof client.v1.simulate.payments.release.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SimulatePaymentsReleaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.simulate.payments.release.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.simulate.payments.release.post>[0]
        options?: Parameters<typeof client.v1.simulate.payments.release.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.simulate.payments.release.post>[0]
            options?: Parameters<typeof client.v1.simulate.payments.release.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.simulate.payments.release.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SimulatePaymentsReturnKey() {
  return ['v1', '/v1/simulate/payments/return', 'POST'] as const
}

export function usePostV1SimulatePaymentsReturn<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.payments.return.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.simulate.payments.return.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.simulate.payments.return.post>[0]
      options?: Parameters<typeof client.v1.simulate.payments.return.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SimulatePaymentsReturnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.simulate.payments.return.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.simulate.payments.return.post>[0]
        options?: Parameters<typeof client.v1.simulate.payments.return.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.simulate.payments.return.post>[0]
            options?: Parameters<typeof client.v1.simulate.payments.return.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.simulate.payments.return.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SimulatePaymentsPaymentTokenActionKey() {
  return ['v1', '/v1/simulate/payments/{payment_token}/action', 'POST'] as const
}

export function usePostV1SimulatePaymentsPaymentTokenAction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.simulate.payments>['action']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.simulate.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.simulate.payments>['action']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.simulate.payments>['action']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.simulate.payments>['action']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SimulatePaymentsPaymentTokenActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.simulate.payments>['action']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.simulate.payments>['action']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.simulate.payments>['action']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.simulate.payments>['action']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.simulate.payments>['action']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.simulate
          .payments(params)
          .action.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SimulateReturnKey() {
  return ['v1', '/v1/simulate/return', 'POST'] as const
}

export function usePostV1SimulateReturn<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.simulate.return.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.simulate.return.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.simulate.return.post>[0]
      options?: Parameters<typeof client.v1.simulate.return.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SimulateReturnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.simulate.return.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.simulate.return.post>[0]
        options?: Parameters<typeof client.v1.simulate.return.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.simulate.return.post>[0]
            options?: Parameters<typeof client.v1.simulate.return.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.simulate.return.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SimulateReturnReversalKey() {
  return ['v1', '/v1/simulate/return_reversal', 'POST'] as const
}

export function usePostV1SimulateReturnReversal<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.return_reversal.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.simulate.return_reversal.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.simulate.return_reversal.post>[0]
      options?: Parameters<typeof client.v1.simulate.return_reversal.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SimulateReturnReversalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.simulate.return_reversal.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.simulate.return_reversal.post>[0]
        options?: Parameters<typeof client.v1.simulate.return_reversal.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.simulate.return_reversal.post>[0]
            options?: Parameters<typeof client.v1.simulate.return_reversal.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.simulate.return_reversal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SimulateTokenizationsKey() {
  return ['v1', '/v1/simulate/tokenizations', 'POST'] as const
}

export function usePostV1SimulateTokenizations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.tokenizations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.simulate.tokenizations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.simulate.tokenizations.post>[0]
      options?: Parameters<typeof client.v1.simulate.tokenizations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SimulateTokenizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.simulate.tokenizations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.simulate.tokenizations.post>[0]
        options?: Parameters<typeof client.v1.simulate.tokenizations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.simulate.tokenizations.post>[0]
            options?: Parameters<typeof client.v1.simulate.tokenizations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.simulate.tokenizations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SimulateVoidKey() {
  return ['v1', '/v1/simulate/void', 'POST'] as const
}

export function usePostV1SimulateVoid<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.simulate.void.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.simulate.void.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.simulate.void.post>[0]
      options?: Parameters<typeof client.v1.simulate.void.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SimulateVoidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.simulate.void.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.simulate.void.post>[0]
        options?: Parameters<typeof client.v1.simulate.void.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.simulate.void.post>[0]
            options?: Parameters<typeof client.v1.simulate.void.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.simulate.void.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SimulateAccountHoldersEnrollmentReviewKey() {
  return ['v1', '/v1/simulate/account_holders/enrollment_review', 'POST'] as const
}

export function usePostV1SimulateAccountHoldersEnrollmentReview<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.simulate.account_holders.enrollment_review.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.simulate.account_holders.enrollment_review.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.simulate.account_holders.enrollment_review.post>[0]
      options?: Parameters<typeof client.v1.simulate.account_holders.enrollment_review.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SimulateAccountHoldersEnrollmentReviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.simulate.account_holders.enrollment_review.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.simulate.account_holders.enrollment_review.post>[0]
        options?: Parameters<typeof client.v1.simulate.account_holders.enrollment_review.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.simulate.account_holders.enrollment_review.post>[0]
            options?: Parameters<
              typeof client.v1.simulate.account_holders.enrollment_review.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.simulate.account_holders.enrollment_review.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SimulateAccountHoldersEnrollmentDocumentReviewKey() {
  return ['v1', '/v1/simulate/account_holders/enrollment_document_review', 'POST'] as const
}

export function usePostV1SimulateAccountHoldersEnrollmentDocumentReview<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.simulate.account_holders.enrollment_document_review.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.v1.simulate.account_holders.enrollment_document_review.post>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.simulate.account_holders.enrollment_document_review.post>[0]
      options?: Parameters<
        typeof client.v1.simulate.account_holders.enrollment_document_review.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SimulateAccountHoldersEnrollmentDocumentReviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.v1.simulate.account_holders.enrollment_document_review.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          typeof client.v1.simulate.account_holders.enrollment_document_review.post
        >[0]
        options?: Parameters<
          typeof client.v1.simulate.account_holders.enrollment_document_review.post
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              typeof client.v1.simulate.account_holders.enrollment_document_review.post
            >[0]
            options?: Parameters<
              typeof client.v1.simulate.account_holders.enrollment_document_review.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v1.simulate.account_holders.enrollment_document_review.post(
            arg.body,
            arg.options,
          )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1StatusKey() {
  return ['v1', '/v1/status'] as const
}

export function useGetV1Status<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1StatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Status<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1StatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ThreeDsAuthenticationSimulateKey() {
  return ['v1', '/v1/three_ds_authentication/simulate', 'POST'] as const
}

export function usePostV1ThreeDsAuthenticationSimulate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.three_ds_authentication.simulate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.three_ds_authentication.simulate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.three_ds_authentication.simulate.post>[0]
      options?: Parameters<typeof client.v1.three_ds_authentication.simulate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ThreeDsAuthenticationSimulateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.three_ds_authentication.simulate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.three_ds_authentication.simulate.post>[0]
        options?: Parameters<typeof client.v1.three_ds_authentication.simulate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.three_ds_authentication.simulate.post>[0]
            options?: Parameters<typeof client.v1.three_ds_authentication.simulate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.three_ds_authentication.simulate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ThreeDsDecisioningSimulateEnterOtpKey() {
  return ['v1', '/v1/three_ds_decisioning/simulate/enter_otp', 'POST'] as const
}

export function usePostV1ThreeDsDecisioningSimulateEnterOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.three_ds_decisioning.simulate.enter_otp.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.three_ds_decisioning.simulate.enter_otp.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.three_ds_decisioning.simulate.enter_otp.post>[0]
      options?: Parameters<typeof client.v1.three_ds_decisioning.simulate.enter_otp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ThreeDsDecisioningSimulateEnterOtpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.three_ds_decisioning.simulate.enter_otp.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.three_ds_decisioning.simulate.enter_otp.post>[0]
        options?: Parameters<typeof client.v1.three_ds_decisioning.simulate.enter_otp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.three_ds_decisioning.simulate.enter_otp.post>[0]
            options?: Parameters<typeof client.v1.three_ds_decisioning.simulate.enter_otp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.three_ds_decisioning.simulate.enter_otp.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ThreeDsAuthenticationThreeDsAuthenticationTokenKey(
  params: Parameters<typeof client.v1.three_ds_authentication>[0],
) {
  return ['v1', '/v1/three_ds_authentication/{three_ds_authentication_token}', params] as const
}

export function useGetV1ThreeDsAuthenticationThreeDsAuthenticationToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.three_ds_authentication>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.three_ds_authentication>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.three_ds_authentication>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.three_ds_authentication>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ThreeDsAuthenticationThreeDsAuthenticationTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.three_ds_authentication>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.three_ds_authentication(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ThreeDsAuthenticationThreeDsAuthenticationToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.three_ds_authentication>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.three_ds_authentication>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.three_ds_authentication>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.three_ds_authentication>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ThreeDsAuthenticationThreeDsAuthenticationTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.three_ds_authentication>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.three_ds_authentication(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ThreeDsDecisioningSecretKey() {
  return ['v1', '/v1/three_ds_decisioning/secret'] as const
}

export function useGetV1ThreeDsDecisioningSecret<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.three_ds_decisioning.secret.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.three_ds_decisioning.secret.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.three_ds_decisioning.secret.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ThreeDsDecisioningSecretKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.three_ds_decisioning.secret.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.three_ds_decisioning.secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ThreeDsDecisioningSecret<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.three_ds_decisioning.secret.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.three_ds_decisioning.secret.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.three_ds_decisioning.secret.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ThreeDsDecisioningSecretKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.three_ds_decisioning.secret.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.three_ds_decisioning.secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ThreeDsDecisioningSecretRotateKey() {
  return ['v1', '/v1/three_ds_decisioning/secret/rotate', 'POST'] as const
}

export function usePostV1ThreeDsDecisioningSecretRotate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.three_ds_decisioning.secret.rotate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.three_ds_decisioning.secret.rotate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.three_ds_decisioning.secret.rotate.post>[0]
      options?: Parameters<typeof client.v1.three_ds_decisioning.secret.rotate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ThreeDsDecisioningSecretRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.three_ds_decisioning.secret.rotate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.three_ds_decisioning.secret.rotate.post>[0]
        options?: Parameters<typeof client.v1.three_ds_decisioning.secret.rotate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.three_ds_decisioning.secret.rotate.post>[0]
            options?: Parameters<typeof client.v1.three_ds_decisioning.secret.rotate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.three_ds_decisioning.secret.rotate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ThreeDsDecisioningChallengeResponseKey() {
  return ['v1', '/v1/three_ds_decisioning/challenge_response', 'POST'] as const
}

export function usePostV1ThreeDsDecisioningChallengeResponse<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.three_ds_decisioning.challenge_response.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.three_ds_decisioning.challenge_response.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.three_ds_decisioning.challenge_response.post>[0]
      options?: Parameters<typeof client.v1.three_ds_decisioning.challenge_response.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ThreeDsDecisioningChallengeResponseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.three_ds_decisioning.challenge_response.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.three_ds_decisioning.challenge_response.post>[0]
        options?: Parameters<typeof client.v1.three_ds_decisioning.challenge_response.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.three_ds_decisioning.challenge_response.post>[0]
            options?: Parameters<typeof client.v1.three_ds_decisioning.challenge_response.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.three_ds_decisioning.challenge_response.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TokenizationDecisioningSecretKey() {
  return ['v1', '/v1/tokenization_decisioning/secret'] as const
}

export function useGetV1TokenizationDecisioningSecret<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.tokenization_decisioning.secret.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.tokenization_decisioning.secret.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.tokenization_decisioning.secret.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TokenizationDecisioningSecretKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.tokenization_decisioning.secret.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tokenization_decisioning.secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TokenizationDecisioningSecret<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.tokenization_decisioning.secret.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.tokenization_decisioning.secret.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.tokenization_decisioning.secret.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TokenizationDecisioningSecretKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.tokenization_decisioning.secret.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tokenization_decisioning.secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TokenizationDecisioningSecretRotateKey() {
  return ['v1', '/v1/tokenization_decisioning/secret/rotate', 'POST'] as const
}

export function usePostV1TokenizationDecisioningSecretRotate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.tokenization_decisioning.secret.rotate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.tokenization_decisioning.secret.rotate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.tokenization_decisioning.secret.rotate.post>[0]
      options?: Parameters<typeof client.v1.tokenization_decisioning.secret.rotate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TokenizationDecisioningSecretRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.tokenization_decisioning.secret.rotate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.tokenization_decisioning.secret.rotate.post>[0]
        options?: Parameters<typeof client.v1.tokenization_decisioning.secret.rotate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.tokenization_decisioning.secret.rotate.post>[0]
            options?: Parameters<typeof client.v1.tokenization_decisioning.secret.rotate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tokenization_decisioning.secret.rotate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CardsCardTokenTokenizationsKey() {
  return ['v1', '/v1/cards/{card_token}/tokenizations', 'POST'] as const
}

export function usePostV1CardsCardTokenTokenizations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['tokenizations']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['tokenizations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.cards>['tokenizations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.cards>['tokenizations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CardsCardTokenTokenizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.cards>['tokenizations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.cards>['tokenizations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.cards>['tokenizations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.cards>['tokenizations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['tokenizations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .cards(params)
          .tokenizations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TokenizationsTokenizationTokenSelectTfaMethodKey() {
  return ['v1', '/v1/tokenizations/{tokenization_token}/select_tfa_method', 'POST'] as const
}

export function usePostV1TokenizationsTokenizationTokenSelectTfaMethod<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.tokenizations>['select_tfa_method']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tokenizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.tokenizations>['select_tfa_method']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tokenizations>['select_tfa_method']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.tokenizations>['select_tfa_method']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TokenizationsTokenizationTokenSelectTfaMethodKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.tokenizations>['select_tfa_method']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tokenizations>['select_tfa_method']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.tokenizations>['select_tfa_method']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.tokenizations>['select_tfa_method']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.tokenizations>['select_tfa_method']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .tokenizations(params)
          .select_tfa_method.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TokenizationsTokenizationTokenSubmitTfaKey() {
  return ['v1', '/v1/tokenizations/{tokenization_token}/submit_tfa', 'POST'] as const
}

export function usePostV1TokenizationsTokenizationTokenSubmitTfa<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['submit_tfa']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tokenizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['submit_tfa']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tokenizations>['submit_tfa']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tokenizations>['submit_tfa']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TokenizationsTokenizationTokenSubmitTfaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['submit_tfa']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tokenizations>['submit_tfa']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tokenizations>['submit_tfa']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.tokenizations>['submit_tfa']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.tokenizations>['submit_tfa']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .tokenizations(params)
          .submit_tfa.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TokenizationsTokenizationTokenPaymentCredentialsKey() {
  return ['v1', '/v1/tokenizations/{tokenization_token}/payment_credentials', 'POST'] as const
}

export function usePostV1TokenizationsTokenizationTokenPaymentCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.tokenizations>['payment_credentials']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tokenizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.tokenizations>['payment_credentials']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.tokenizations>['payment_credentials']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.tokenizations>['payment_credentials']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TokenizationsTokenizationTokenPaymentCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.tokenizations>['payment_credentials']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.tokenizations>['payment_credentials']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.tokenizations>['payment_credentials']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.tokenizations>['payment_credentials']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.tokenizations>['payment_credentials']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .tokenizations(params)
          .payment_credentials.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TokenizationsKey(
  options?: Parameters<typeof client.v1.tokenizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tokenizations', keyArgs] as const
}

export function useGetV1Tokenizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokenizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tokenizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.tokenizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TokenizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.tokenizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tokenizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Tokenizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokenizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tokenizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.tokenizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TokenizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.tokenizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tokenizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TokenizationsTokenizationTokenKey(
  params: Parameters<typeof client.v1.tokenizations>[0],
) {
  return ['v1', '/v1/tokenizations/{tokenization_token}', params] as const
}

export function useGetV1TokenizationsTokenizationToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tokenizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tokenizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TokenizationsTokenizationTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tokenizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TokenizationsTokenizationToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tokenizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tokenizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TokenizationsTokenizationTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tokenizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TokenizationsTokenizationTokenPauseKey() {
  return ['v1', '/v1/tokenizations/{tokenization_token}/pause', 'POST'] as const
}

export function usePostV1TokenizationsTokenizationTokenPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['pause']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tokenizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['pause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tokenizations>['pause']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tokenizations>['pause']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TokenizationsTokenizationTokenPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['pause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tokenizations>['pause']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tokenizations>['pause']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.tokenizations>['pause']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tokenizations>['pause']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .tokenizations(params)
          .pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TokenizationsTokenizationTokenUnpauseKey() {
  return ['v1', '/v1/tokenizations/{tokenization_token}/unpause', 'POST'] as const
}

export function usePostV1TokenizationsTokenizationTokenUnpause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['unpause']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tokenizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['unpause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tokenizations>['unpause']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tokenizations>['unpause']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TokenizationsTokenizationTokenUnpauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['unpause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tokenizations>['unpause']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tokenizations>['unpause']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.tokenizations>['unpause']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tokenizations>['unpause']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .tokenizations(params)
          .unpause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TokenizationsTokenizationTokenDeactivateKey() {
  return ['v1', '/v1/tokenizations/{tokenization_token}/deactivate', 'POST'] as const
}

export function usePostV1TokenizationsTokenizationTokenDeactivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['deactivate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tokenizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['deactivate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tokenizations>['deactivate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tokenizations>['deactivate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TokenizationsTokenizationTokenDeactivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['deactivate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tokenizations>['deactivate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tokenizations>['deactivate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.tokenizations>['deactivate']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.tokenizations>['deactivate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .tokenizations(params)
          .deactivate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TokenizationsTokenizationTokenActivateKey() {
  return ['v1', '/v1/tokenizations/{tokenization_token}/activate', 'POST'] as const
}

export function usePostV1TokenizationsTokenizationTokenActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['activate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tokenizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['activate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tokenizations>['activate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tokenizations>['activate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TokenizationsTokenizationTokenActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokenizations>['activate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tokenizations>['activate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tokenizations>['activate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.tokenizations>['activate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tokenizations>['activate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .tokenizations(params)
          .activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TokenizationsTokenizationTokenResendActivationCodeKey() {
  return ['v1', '/v1/tokenizations/{tokenization_token}/resend_activation_code', 'POST'] as const
}

export function usePostV1TokenizationsTokenizationTokenResendActivationCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.tokenizations>['resend_activation_code']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tokenizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.tokenizations>['resend_activation_code']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.tokenizations>['resend_activation_code']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.tokenizations>['resend_activation_code']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TokenizationsTokenizationTokenResendActivationCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.tokenizations>['resend_activation_code']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.tokenizations>['resend_activation_code']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.tokenizations>['resend_activation_code']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.tokenizations>['resend_activation_code']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.tokenizations>['resend_activation_code']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .tokenizations(params)
          .resend_activation_code.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TokenizationsTokenizationTokenUpdateDigitalCardArtKey() {
  return ['v1', '/v1/tokenizations/{tokenization_token}/update_digital_card_art', 'POST'] as const
}

export function usePostV1TokenizationsTokenizationTokenUpdateDigitalCardArt<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.tokenizations>['update_digital_card_art']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tokenizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.tokenizations>['update_digital_card_art']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.tokenizations>['update_digital_card_art']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.tokenizations>['update_digital_card_art']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TokenizationsTokenizationTokenUpdateDigitalCardArtKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.tokenizations>['update_digital_card_art']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.tokenizations>['update_digital_card_art']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.tokenizations>['update_digital_card_art']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.tokenizations>['update_digital_card_art']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.tokenizations>['update_digital_card_art']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .tokenizations(params)
          .update_digital_card_art.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TransactionsKey(
  options?: Parameters<typeof client.v1.transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/transactions', keyArgs] as const
}

export function useGetV1Transactions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.transactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.transactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.transactions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Transactions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.transactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.transactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.transactions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TransactionsTransactionTokenKey(
  params: Parameters<typeof client.v1.transactions>[0],
) {
  return ['v1', '/v1/transactions/{transaction_token}', params] as const
}

export function useGetV1TransactionsTransactionToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionsTransactionTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TransactionsTransactionToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionsTransactionTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TransactionMonitoringCasesKey(
  options?: Parameters<typeof client.v1.transaction_monitoring.cases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/transaction_monitoring/cases', keyArgs] as const
}

export function useGetV1TransactionMonitoringCases<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.transaction_monitoring.cases.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.transaction_monitoring.cases.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.transaction_monitoring.cases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionMonitoringCasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.transaction_monitoring.cases.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transaction_monitoring.cases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TransactionMonitoringCases<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.transaction_monitoring.cases.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.transaction_monitoring.cases.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.transaction_monitoring.cases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionMonitoringCasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.transaction_monitoring.cases.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transaction_monitoring.cases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TransactionMonitoringCasesCaseTokenKey(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
) {
  return ['v1', '/v1/transaction_monitoring/cases/{case_token}', params] as const
}

export function useGetV1TransactionMonitoringCasesCaseToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionMonitoringCasesCaseTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TransactionMonitoringCasesCaseToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionMonitoringCasesCaseTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1TransactionMonitoringCasesCaseTokenKey() {
  return ['v1', '/v1/transaction_monitoring/cases/{case_token}', 'PATCH'] as const
}

export function usePatchV1TransactionMonitoringCasesCaseToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1TransactionMonitoringCasesCaseTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.transaction_monitoring.cases>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TransactionMonitoringCasesCaseTokenActivityKey(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.transaction_monitoring.cases>['activity']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/transaction_monitoring/cases/{case_token}/activity', params, keyArgs] as const
}

export function useGetV1TransactionMonitoringCasesCaseTokenActivity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['activity']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['activity']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.transaction_monitoring.cases>['activity']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionMonitoringCasesCaseTokenActivityKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['activity']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(params)
          .activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TransactionMonitoringCasesCaseTokenActivity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['activity']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['activity']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.transaction_monitoring.cases>['activity']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionMonitoringCasesCaseTokenActivityKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['activity']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(params)
          .activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TransactionMonitoringCasesCaseTokenTransactionsKey(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.transaction_monitoring.cases>['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/transaction_monitoring/cases/{case_token}/transactions',
    params,
    keyArgs,
  ] as const
}

export function useGetV1TransactionMonitoringCasesCaseTokenTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.transaction_monitoring.cases>['transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.transaction_monitoring.cases>['transactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionMonitoringCasesCaseTokenTransactionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.transaction_monitoring.cases>['transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(params)
          .transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TransactionMonitoringCasesCaseTokenTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.transaction_monitoring.cases>['transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.transaction_monitoring.cases>['transactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionMonitoringCasesCaseTokenTransactionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.transaction_monitoring.cases>['transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(params)
          .transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TransactionMonitoringCasesCaseTokenCardsKey(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
) {
  return ['v1', '/v1/transaction_monitoring/cases/{case_token}/cards', params] as const
}

export function useGetV1TransactionMonitoringCasesCaseTokenCards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['cards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['cards']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.transaction_monitoring.cases>['cards']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionMonitoringCasesCaseTokenCardsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['cards']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(params)
          .cards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TransactionMonitoringCasesCaseTokenCards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['cards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['cards']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.transaction_monitoring.cases>['cards']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionMonitoringCasesCaseTokenCardsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['cards']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(params)
          .cards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TransactionMonitoringCasesCaseTokenCommentsKey() {
  return ['v1', '/v1/transaction_monitoring/cases/{case_token}/comments', 'POST'] as const
}

export function usePostV1TransactionMonitoringCasesCaseTokenComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TransactionMonitoringCasesCaseTokenCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(params)
          .comments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TransactionMonitoringCasesCaseTokenCommentsCommentTokenKey() {
  return [
    'v1',
    '/v1/transaction_monitoring/cases/{case_token}/comments/{comment_token}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  params2: Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1TransactionMonitoringCasesCaseTokenCommentsCommentTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(params)
          .comments(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1TransactionMonitoringCasesCaseTokenCommentsCommentTokenKey() {
  return [
    'v1',
    '/v1/transaction_monitoring/cases/{case_token}/comments/{comment_token}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  params2: Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1TransactionMonitoringCasesCaseTokenCommentsCommentTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['comments']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(params)
          .comments(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TransactionMonitoringCasesCaseTokenFilesKey(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/transaction_monitoring/cases/{case_token}/files', params, keyArgs] as const
}

export function useGetV1TransactionMonitoringCasesCaseTokenFiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionMonitoringCasesCaseTokenFilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(params)
          .files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TransactionMonitoringCasesCaseTokenFiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionMonitoringCasesCaseTokenFilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(params)
          .files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TransactionMonitoringCasesCaseTokenFilesKey() {
  return ['v1', '/v1/transaction_monitoring/cases/{case_token}/files', 'POST'] as const
}

export function usePostV1TransactionMonitoringCasesCaseTokenFiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TransactionMonitoringCasesCaseTokenFilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.transaction_monitoring.cases>['files']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(params)
          .files.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TransactionMonitoringCasesCaseTokenFilesFileTokenKey(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  params2: Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>[0],
) {
  return [
    'v1',
    '/v1/transaction_monitoring/cases/{case_token}/files/{file_token}',
    params,
    params2,
  ] as const
}

export function useGetV1TransactionMonitoringCasesCaseTokenFilesFileToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  params2: Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionMonitoringCasesCaseTokenFilesFileTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(params)
          .files(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TransactionMonitoringCasesCaseTokenFilesFileToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  params2: Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionMonitoringCasesCaseTokenFilesFileTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(params)
          .files(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1TransactionMonitoringCasesCaseTokenFilesFileTokenKey() {
  return [
    'v1',
    '/v1/transaction_monitoring/cases/{case_token}/files/{file_token}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v1.transaction_monitoring.cases>[0],
  params2: Parameters<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TransactionMonitoringCasesCaseTokenFilesFileTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.transaction_monitoring.cases>['files']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1.transaction_monitoring
          .cases(params)
          .files(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TransactionMonitoringQueuesKey(
  options?: Parameters<typeof client.v1.transaction_monitoring.queues.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/transaction_monitoring/queues', keyArgs] as const
}

export function useGetV1TransactionMonitoringQueues<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.transaction_monitoring.queues.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.transaction_monitoring.queues.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.transaction_monitoring.queues.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionMonitoringQueuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.transaction_monitoring.queues.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transaction_monitoring.queues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TransactionMonitoringQueues<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.transaction_monitoring.queues.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.transaction_monitoring.queues.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.transaction_monitoring.queues.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionMonitoringQueuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.transaction_monitoring.queues.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transaction_monitoring.queues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TransactionMonitoringQueuesKey() {
  return ['v1', '/v1/transaction_monitoring/queues', 'POST'] as const
}

export function usePostV1TransactionMonitoringQueues<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.transaction_monitoring.queues.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.transaction_monitoring.queues.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.transaction_monitoring.queues.post>[0]
      options?: Parameters<typeof client.v1.transaction_monitoring.queues.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TransactionMonitoringQueuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.transaction_monitoring.queues.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.transaction_monitoring.queues.post>[0]
        options?: Parameters<typeof client.v1.transaction_monitoring.queues.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.transaction_monitoring.queues.post>[0]
            options?: Parameters<typeof client.v1.transaction_monitoring.queues.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.transaction_monitoring.queues.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TransactionMonitoringQueuesQueueTokenKey(
  params: Parameters<typeof client.v1.transaction_monitoring.queues>[0],
) {
  return ['v1', '/v1/transaction_monitoring/queues/{queue_token}', params] as const
}

export function useGetV1TransactionMonitoringQueuesQueueToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.queues>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.transaction_monitoring.queues>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionMonitoringQueuesQueueTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transaction_monitoring
          .queues(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TransactionMonitoringQueuesQueueToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.queues>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.transaction_monitoring.queues>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionMonitoringQueuesQueueTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transaction_monitoring
          .queues(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1TransactionMonitoringQueuesQueueTokenKey() {
  return ['v1', '/v1/transaction_monitoring/queues/{queue_token}', 'DELETE'] as const
}

export function useDeleteV1TransactionMonitoringQueuesQueueToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.queues>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.transaction_monitoring.queues>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.transaction_monitoring.queues>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TransactionMonitoringQueuesQueueTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.transaction_monitoring.queues>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.transaction_monitoring.queues>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v1.transaction_monitoring.queues>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.transaction_monitoring.queues>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.transaction_monitoring
          .queues(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1TransactionMonitoringQueuesQueueTokenKey() {
  return ['v1', '/v1/transaction_monitoring/queues/{queue_token}', 'PATCH'] as const
}

export function usePatchV1TransactionMonitoringQueuesQueueToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transaction_monitoring.queues>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.transaction_monitoring.queues>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.transaction_monitoring.queues>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1TransactionMonitoringQueuesQueueTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transaction_monitoring.queues>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.transaction_monitoring.queues>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.transaction_monitoring.queues>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.transaction_monitoring.queues>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.transaction_monitoring.queues>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.transaction_monitoring
          .queues(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TransferKey() {
  return ['v1', '/v1/transfer', 'POST'] as const
}

export function usePostV1Transfer<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.transfer.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.transfer.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.transfer.post>[0]
      options?: Parameters<typeof client.v1.transfer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.transfer.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.transfer.post>[0]
        options?: Parameters<typeof client.v1.transfer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.transfer.post>[0]
            options?: Parameters<typeof client.v1.transfer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.transfer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TransferLimitsKey(
  options?: Parameters<typeof client.v1.transfer_limits.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/transfer_limits', keyArgs] as const
}

export function useGetV1TransferLimits<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.transfer_limits.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.transfer_limits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.transfer_limits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransferLimitsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.transfer_limits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transfer_limits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TransferLimits<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.transfer_limits.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.transfer_limits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.transfer_limits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransferLimitsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.transfer_limits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transfer_limits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BookTransfersKey(
  options?: Parameters<typeof client.v1.book_transfers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/book_transfers', keyArgs] as const
}

export function useGetV1BookTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.book_transfers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.book_transfers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.book_transfers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BookTransfersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.book_transfers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.book_transfers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BookTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.book_transfers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.book_transfers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.book_transfers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BookTransfersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.book_transfers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.book_transfers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BookTransfersKey() {
  return ['v1', '/v1/book_transfers', 'POST'] as const
}

export function usePostV1BookTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.book_transfers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.book_transfers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.book_transfers.post>[0]
      options?: Parameters<typeof client.v1.book_transfers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BookTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.book_transfers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.book_transfers.post>[0]
        options?: Parameters<typeof client.v1.book_transfers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.book_transfers.post>[0]
            options?: Parameters<typeof client.v1.book_transfers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.book_transfers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BookTransfersBookTransferTokenKey(
  params: Parameters<typeof client.v1.book_transfers>[0],
) {
  return ['v1', '/v1/book_transfers/{book_transfer_token}', params] as const
}

export function useGetV1BookTransfersBookTransferToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.book_transfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.book_transfers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BookTransfersBookTransferTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.book_transfers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BookTransfersBookTransferToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.book_transfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.book_transfers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BookTransfersBookTransferTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.book_transfers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BookTransfersBookTransferTokenRetryKey() {
  return ['v1', '/v1/book_transfers/{book_transfer_token}/retry', 'POST'] as const
}

export function usePostV1BookTransfersBookTransferTokenRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['retry']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.book_transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.book_transfers>['retry']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.book_transfers>['retry']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BookTransfersBookTransferTokenRetryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.book_transfers>['retry']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.book_transfers>['retry']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.book_transfers>['retry']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.book_transfers>['retry']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .book_transfers(params)
          .retry.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BookTransfersBookTransferTokenReverseKey() {
  return ['v1', '/v1/book_transfers/{book_transfer_token}/reverse', 'POST'] as const
}

export function usePostV1BookTransfersBookTransferTokenReverse<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['reverse']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.book_transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['reverse']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.book_transfers>['reverse']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.book_transfers>['reverse']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BookTransfersBookTransferTokenReverseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.book_transfers>['reverse']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.book_transfers>['reverse']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.book_transfers>['reverse']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.book_transfers>['reverse']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.book_transfers>['reverse']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .book_transfers(params)
          .reverse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ExternalPaymentsKey(
  options?: Parameters<typeof client.v1.external_payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/external_payments', keyArgs] as const
}

export function useGetV1ExternalPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.external_payments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.external_payments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.external_payments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExternalPaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.external_payments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.external_payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ExternalPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.external_payments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.external_payments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.external_payments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExternalPaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.external_payments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.external_payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ExternalPaymentsKey() {
  return ['v1', '/v1/external_payments', 'POST'] as const
}

export function usePostV1ExternalPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.external_payments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.external_payments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.external_payments.post>[0]
      options?: Parameters<typeof client.v1.external_payments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ExternalPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.external_payments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.external_payments.post>[0]
        options?: Parameters<typeof client.v1.external_payments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.external_payments.post>[0]
            options?: Parameters<typeof client.v1.external_payments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.external_payments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ExternalPaymentsExternalPaymentTokenKey(
  params: Parameters<typeof client.v1.external_payments>[0],
) {
  return ['v1', '/v1/external_payments/{external_payment_token}', params] as const
}

export function useGetV1ExternalPaymentsExternalPaymentToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.external_payments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.external_payments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExternalPaymentsExternalPaymentTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.external_payments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ExternalPaymentsExternalPaymentToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.external_payments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.external_payments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExternalPaymentsExternalPaymentTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.external_payments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ExternalPaymentsExternalPaymentTokenSettleKey() {
  return ['v1', '/v1/external_payments/{external_payment_token}/settle', 'POST'] as const
}

export function usePostV1ExternalPaymentsExternalPaymentTokenSettle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['settle']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.external_payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['settle']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.external_payments>['settle']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.external_payments>['settle']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ExternalPaymentsExternalPaymentTokenSettleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['settle']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.external_payments>['settle']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.external_payments>['settle']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.external_payments>['settle']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_payments>['settle']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .external_payments(params)
          .settle.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ExternalPaymentsExternalPaymentTokenReleaseKey() {
  return ['v1', '/v1/external_payments/{external_payment_token}/release', 'POST'] as const
}

export function usePostV1ExternalPaymentsExternalPaymentTokenRelease<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['release']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.external_payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['release']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.external_payments>['release']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.external_payments>['release']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ExternalPaymentsExternalPaymentTokenReleaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['release']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.external_payments>['release']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.external_payments>['release']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.external_payments>['release']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_payments>['release']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .external_payments(params)
          .release.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ExternalPaymentsExternalPaymentTokenCancelKey() {
  return ['v1', '/v1/external_payments/{external_payment_token}/cancel', 'POST'] as const
}

export function usePostV1ExternalPaymentsExternalPaymentTokenCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.external_payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.external_payments>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.external_payments>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ExternalPaymentsExternalPaymentTokenCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.external_payments>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.external_payments>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.external_payments>['cancel']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_payments>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .external_payments(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ExternalPaymentsExternalPaymentTokenReverseKey() {
  return ['v1', '/v1/external_payments/{external_payment_token}/reverse', 'POST'] as const
}

export function usePostV1ExternalPaymentsExternalPaymentTokenReverse<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['reverse']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.external_payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['reverse']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.external_payments>['reverse']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.external_payments>['reverse']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ExternalPaymentsExternalPaymentTokenReverseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.external_payments>['reverse']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.external_payments>['reverse']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.external_payments>['reverse']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.external_payments>['reverse']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.external_payments>['reverse']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .external_payments(params)
          .reverse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ManagementOperationsKey(
  options?: Parameters<typeof client.v1.management_operations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/management_operations', keyArgs] as const
}

export function useGetV1ManagementOperations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.management_operations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.management_operations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.management_operations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ManagementOperationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.management_operations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.management_operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ManagementOperations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.management_operations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.management_operations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.management_operations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ManagementOperationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.management_operations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.management_operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ManagementOperationsKey() {
  return ['v1', '/v1/management_operations', 'POST'] as const
}

export function usePostV1ManagementOperations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.management_operations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.management_operations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.management_operations.post>[0]
      options?: Parameters<typeof client.v1.management_operations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ManagementOperationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.management_operations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.management_operations.post>[0]
        options?: Parameters<typeof client.v1.management_operations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.management_operations.post>[0]
            options?: Parameters<typeof client.v1.management_operations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.management_operations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ManagementOperationsManagementOperationTokenKey(
  params: Parameters<typeof client.v1.management_operations>[0],
) {
  return ['v1', '/v1/management_operations/{management_operation_token}', params] as const
}

export function useGetV1ManagementOperationsManagementOperationToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.management_operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.management_operations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.management_operations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.management_operations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ManagementOperationsManagementOperationTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.management_operations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.management_operations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ManagementOperationsManagementOperationToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.management_operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.management_operations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.management_operations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.management_operations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ManagementOperationsManagementOperationTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.management_operations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.management_operations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ManagementOperationsManagementOperationTokenReverseKey() {
  return ['v1', '/v1/management_operations/{management_operation_token}/reverse', 'POST'] as const
}

export function usePostV1ManagementOperationsManagementOperationTokenReverse<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.management_operations>['reverse']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.management_operations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.management_operations>['reverse']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.management_operations>['reverse']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.management_operations>['reverse']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ManagementOperationsManagementOperationTokenReverseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.management_operations>['reverse']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.management_operations>['reverse']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.management_operations>['reverse']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.management_operations>['reverse']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.management_operations>['reverse']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .management_operations(params)
          .reverse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1NetworkProgramsKey(
  options?: Parameters<typeof client.v1.network_programs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/network_programs', keyArgs] as const
}

export function useGetV1NetworkPrograms<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.network_programs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.network_programs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.network_programs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NetworkProgramsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.network_programs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.network_programs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1NetworkPrograms<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.network_programs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.network_programs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.network_programs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NetworkProgramsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.network_programs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.network_programs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1NetworkProgramsNetworkProgramTokenKey(
  params: Parameters<typeof client.v1.network_programs>[0],
) {
  return ['v1', '/v1/network_programs/{network_program_token}', params] as const
}

export function useGetV1NetworkProgramsNetworkProgramToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.network_programs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.network_programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.network_programs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.network_programs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NetworkProgramsNetworkProgramTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.network_programs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.network_programs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1NetworkProgramsNetworkProgramToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.network_programs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.network_programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.network_programs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.network_programs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NetworkProgramsNetworkProgramTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.network_programs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.network_programs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FundingEventsKey(
  options?: Parameters<typeof client.v1.funding_events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/funding_events', keyArgs] as const
}

export function useGetV1FundingEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.funding_events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.funding_events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.funding_events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FundingEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.funding_events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.funding_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FundingEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.funding_events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.funding_events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.funding_events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FundingEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.funding_events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.funding_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FundingEventsFundingEventTokenKey(
  params: Parameters<typeof client.v1.funding_events>[0],
) {
  return ['v1', '/v1/funding_events/{funding_event_token}', params] as const
}

export function useGetV1FundingEventsFundingEventToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.funding_events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.funding_events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FundingEventsFundingEventTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.funding_events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FundingEventsFundingEventToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.funding_events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.funding_events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FundingEventsFundingEventTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.funding_events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FundingEventsFundingEventTokenDetailsKey(
  params: Parameters<typeof client.v1.funding_events>[0],
) {
  return ['v1', '/v1/funding_events/{funding_event_token}/details', params] as const
}

export function useGetV1FundingEventsFundingEventTokenDetails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.funding_events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.funding_events>['details']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FundingEventsFundingEventTokenDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.funding_events(params).details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FundingEventsFundingEventTokenDetails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.funding_events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.funding_events>['details']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FundingEventsFundingEventTokenDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.funding_events>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.funding_events(params).details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2DisputesKey(options?: Parameters<typeof client.v2.disputes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/disputes', keyArgs] as const
}

export function useGetV2Disputes<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disputes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.disputes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DisputesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.disputes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Disputes<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disputes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.disputes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DisputesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.disputes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2DisputesDisputeTokenKey(params: Parameters<typeof client.v2.disputes>[0]) {
  return ['v2', '/v2/disputes/{dispute_token}', params] as const
}

export function useGetV2DisputesDisputeToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.disputes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DisputesDisputeTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.disputes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DisputesDisputeToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.disputes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DisputesDisputeTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.disputes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
