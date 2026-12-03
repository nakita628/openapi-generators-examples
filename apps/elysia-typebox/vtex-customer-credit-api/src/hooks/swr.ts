import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiCreditcontrolAccountsKey() {
  return ['api', '/api/creditcontrol/accounts'] as const
}

export function useGetApiCreditcontrolAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.accounts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.creditcontrol.accounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.creditcontrol.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCreditcontrolAccountsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.creditcontrol.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.creditcontrol.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCreditcontrolAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.accounts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.creditcontrol.accounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.creditcontrol.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCreditcontrolAccountsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.creditcontrol.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.creditcontrol.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCreditcontrolAccountsKey() {
  return ['api', '/api/creditcontrol/accounts', 'POST'] as const
}

export function usePostApiCreditcontrolAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.accounts.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.creditcontrol.accounts.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.creditcontrol.accounts.post>[0]
      options: Parameters<typeof client.api.creditcontrol.accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCreditcontrolAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.creditcontrol.accounts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.creditcontrol.accounts.post>[0]
        options: Parameters<typeof client.api.creditcontrol.accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.creditcontrol.accounts.post>[0]
            options: Parameters<typeof client.api.creditcontrol.accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol.accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiCreditcontrolAccountsAccountIdKey() {
  return ['api', '/api/creditcontrol/accounts/{accountId}', 'PUT'] as const
}

export function usePutApiCreditcontrolAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCreditcontrolAccountsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCreditcontrolAccountsCreditAccountIdKey(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
) {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}', params] as const
}

export function useGetApiCreditcontrolAccountsCreditAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCreditcontrolAccountsCreditAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.creditcontrol.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCreditcontrolAccountsCreditAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCreditcontrolAccountsCreditAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.creditcontrol.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCreditcontrolAccountsCreditAccountIdKey() {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}', 'PUT'] as const
}

export function usePutApiCreditcontrolAccountsCreditAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCreditcontrolAccountsCreditAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCreditcontrolAccountsCreditAccountIdKey() {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}', 'DELETE'] as const
}

export function useDeleteApiCreditcontrolAccountsCreditAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCreditcontrolAccountsCreditAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiCreditcontrolAccountsCreditAccountIdCreditlimitKey() {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}/creditlimit', 'PUT'] as const
}

export function usePutApiCreditcontrolAccountsCreditAccountIdCreditlimit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['creditlimit']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['creditlimit']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.creditcontrol.accounts>['creditlimit']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.creditcontrol.accounts>['creditlimit']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCreditcontrolAccountsCreditAccountIdCreditlimitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['creditlimit']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.creditcontrol.accounts>['creditlimit']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.creditcontrol.accounts>['creditlimit']['put']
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
              ReturnType<typeof client.api.creditcontrol.accounts>['creditlimit']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.creditcontrol.accounts>['creditlimit']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .creditlimit.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCreditcontrolAccountsCreditAccountIdHoldersKey() {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}/holders', 'POST'] as const
}

export function usePostApiCreditcontrolAccountsCreditAccountIdHolders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['holders']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.creditcontrol.accounts>['holders']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCreditcontrolAccountsCreditAccountIdHoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['holders']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.creditcontrol.accounts>['holders']['post']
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
              ReturnType<typeof client.api.creditcontrol.accounts>['holders']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.creditcontrol.accounts>['holders']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .holders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCreditcontrolAccountsCreditAccountIdHoldersHolderIdKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/holders/{holderId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCreditcontrolAccountsCreditAccountIdHoldersHolderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>['delete']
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
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['holders']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .holders(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCreditcontrolAccountsCreditAccountIdInvoicesKey(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
) {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}/invoices', params] as const
}

export function useGetApiCreditcontrolAccountsCreditAccountIdInvoices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCreditcontrolAccountsCreditAccountIdInvoicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCreditcontrolAccountsCreditAccountIdInvoices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCreditcontrolAccountsCreditAccountIdInvoicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdKey(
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

export function useGetApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceId<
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
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .invoices(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceId<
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
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .invoices(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['put']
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
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .invoices(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['delete']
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
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .invoices(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPaymentsKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}/payments',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
              >['payments']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
              >['payments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .invoices(params2)
          .payments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPostponementKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}/postponement',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['invoices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPostponementKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
              >['postponement']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['invoices']
              >['postponement']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .invoices(params2)
          .postponement.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCreditcontrolAccountsCreditAccountIdStatementsKey(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
) {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}/statements', params] as const
}

export function useGetApiCreditcontrolAccountsCreditAccountIdStatements<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.creditcontrol.accounts>['statements']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCreditcontrolAccountsCreditAccountIdStatementsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .statements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCreditcontrolAccountsCreditAccountIdStatements<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.creditcontrol.accounts>['statements']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCreditcontrolAccountsCreditAccountIdStatementsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .statements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCreditcontrolAccountsCreditAccountIdStatementsStatementIdKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/statements/{statementId}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApiCreditcontrolAccountsCreditAccountIdStatementsStatementIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>['put']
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
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['statements']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .statements(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiCreditcontrolAccountsCreditAccountIdToleranceKey() {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}/tolerance', 'PUT'] as const
}

export function usePutApiCreditcontrolAccountsCreditAccountIdTolerance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['tolerance']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['tolerance']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.creditcontrol.accounts>['tolerance']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.creditcontrol.accounts>['tolerance']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCreditcontrolAccountsCreditAccountIdToleranceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['tolerance']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.creditcontrol.accounts>['tolerance']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.creditcontrol.accounts>['tolerance']['put']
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
              ReturnType<typeof client.api.creditcontrol.accounts>['tolerance']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.creditcontrol.accounts>['tolerance']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .tolerance.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCreditcontrolAccountsCreditAccountIdTransactionKey() {
  return ['api', '/api/creditcontrol/accounts/{creditAccountId}/transaction', 'POST'] as const
}

export function usePostApiCreditcontrolAccountsCreditAccountIdTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transaction']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transaction']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.creditcontrol.accounts>['transaction']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.creditcontrol.accounts>['transaction']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCreditcontrolAccountsCreditAccountIdTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transaction']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.creditcontrol.accounts>['transaction']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.creditcontrol.accounts>['transaction']['post']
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
              ReturnType<typeof client.api.creditcontrol.accounts>['transaction']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.creditcontrol.accounts>['transaction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .transaction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/transactions/{transactionId}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['put']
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
                ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .transactions(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/transactions/{transactionId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>['delete']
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
                ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .transactions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdRefundsKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/transactions/{transactionId}/refunds',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdRefundsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
              >['refunds']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
              >['refunds']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .transactions(params2)
          .refunds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdSettlementKey() {
  return [
    'api',
    '/api/creditcontrol/accounts/{creditAccountId}/transactions/{transactionId}/settlement',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.api.creditcontrol.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.creditcontrol.accounts>['transactions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdSettlementKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
              >['settlement']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.creditcontrol.accounts>['transactions']
              >['settlement']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol
          .accounts(params)
          .transactions(params2)
          .settlement.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCreditcontrolInvoicesKey(
  options: Parameters<typeof client.api.creditcontrol.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/creditcontrol/invoices', keyArgs] as const
}

export function useGetApiCreditcontrolInvoices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.invoices.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.creditcontrol.invoices.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.creditcontrol.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCreditcontrolInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.creditcontrol.invoices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.creditcontrol.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCreditcontrolInvoices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.invoices.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.creditcontrol.invoices.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.creditcontrol.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCreditcontrolInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.creditcontrol.invoices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.creditcontrol.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCreditcontrolStoreconfigKey() {
  return ['api', '/api/creditcontrol/storeconfig'] as const
}

export function useGetApiCreditcontrolStoreconfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.creditcontrol.storeconfig.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCreditcontrolStoreconfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.creditcontrol.storeconfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCreditcontrolStoreconfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.creditcontrol.storeconfig.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCreditcontrolStoreconfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.creditcontrol.storeconfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCreditcontrolStoreconfigKey() {
  return ['api', '/api/creditcontrol/storeconfig', 'PUT'] as const
}

export function usePutApiCreditcontrolStoreconfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.creditcontrol.storeconfig.put>[0]
      options: Parameters<typeof client.api.creditcontrol.storeconfig.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCreditcontrolStoreconfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.creditcontrol.storeconfig.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.creditcontrol.storeconfig.put>[0]
        options: Parameters<typeof client.api.creditcontrol.storeconfig.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.creditcontrol.storeconfig.put>[0]
            options: Parameters<typeof client.api.creditcontrol.storeconfig.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.creditcontrol.storeconfig.put(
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
