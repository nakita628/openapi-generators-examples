import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountingKey() {
  return ['accounting'] as const
}

export function getGetAccountingBalanceSheetKey(
  options: Parameters<(typeof client.accounting)['balance-sheet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/balance-sheet', keyArgs] as const
}

export function useGetAccountingBalanceSheet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['balance-sheet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['balance-sheet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.accounting)['balance-sheet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingBalanceSheetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['balance-sheet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['balance-sheet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingBalanceSheet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['balance-sheet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['balance-sheet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.accounting)['balance-sheet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingBalanceSheetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['balance-sheet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['balance-sheet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountingBillsKey(
  options: Parameters<typeof client.accounting.bills.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/bills', keyArgs] as const
}

export function useGetAccountingBills<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.bills.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounting.bills.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.accounting.bills.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingBillsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.accounting.bills.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.bills.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingBills<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.bills.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounting.bills.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.accounting.bills.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingBillsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.accounting.bills.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.bills.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountingBillsKey() {
  return ['accounting', '/accounting/bills', 'POST'] as const
}

export function usePostAccountingBills<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.bills.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounting.bills.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounting.bills.post>[0]
      options: Parameters<typeof client.accounting.bills.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingBillsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.accounting.bills.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounting.bills.post>[0]
        options: Parameters<typeof client.accounting.bills.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounting.bills.post>[0]
            options: Parameters<typeof client.accounting.bills.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.bills.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingBillsIdKey(
  params: Parameters<typeof client.accounting.bills>[0],
  options: Parameters<ReturnType<typeof client.accounting.bills>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/bills/{id}', params, keyArgs] as const
}

export function useGetAccountingBillsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.bills>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.accounting.bills>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingBillsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.bills(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingBillsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.bills>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.accounting.bills>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingBillsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.bills(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAccountingBillsIdKey() {
  return ['accounting', '/accounting/bills/{id}', 'DELETE'] as const
}

export function useDeleteAccountingBillsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.bills>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounting.bills>['delete']>[0]
        options: Parameters<ReturnType<typeof client.accounting.bills>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountingBillsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounting.bills>['delete']>[0]
        options: Parameters<ReturnType<typeof client.accounting.bills>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.accounting.bills>['delete']>[0]
            options: Parameters<ReturnType<typeof client.accounting.bills>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.bills(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAccountingBillsIdKey() {
  return ['accounting', '/accounting/bills/{id}', 'PATCH'] as const
}

export function usePatchAccountingBillsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.bills>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounting.bills>['patch']>[0]
        options: Parameters<ReturnType<typeof client.accounting.bills>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountingBillsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.bills>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounting.bills>['patch']>[0]
        options: Parameters<ReturnType<typeof client.accounting.bills>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounting.bills>['patch']>[0]
            options: Parameters<ReturnType<typeof client.accounting.bills>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.bills(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingCompanyInfoKey(
  options: Parameters<(typeof client.accounting)['company-info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/company-info', keyArgs] as const
}

export function useGetAccountingCompanyInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['company-info']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['company-info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.accounting)['company-info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCompanyInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['company-info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['company-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingCompanyInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['company-info']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['company-info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.accounting)['company-info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCompanyInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['company-info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['company-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountingCreditNotesKey(
  options: Parameters<(typeof client.accounting)['credit-notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/credit-notes', keyArgs] as const
}

export function useGetAccountingCreditNotes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['credit-notes']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['credit-notes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.accounting)['credit-notes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCreditNotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['credit-notes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['credit-notes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingCreditNotes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['credit-notes']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['credit-notes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.accounting)['credit-notes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCreditNotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['credit-notes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['credit-notes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountingCreditNotesKey() {
  return ['accounting', '/accounting/credit-notes', 'POST'] as const
}

export function usePostAccountingCreditNotes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['credit-notes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['credit-notes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.accounting)['credit-notes']['post']>[0]
      options: Parameters<(typeof client.accounting)['credit-notes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingCreditNotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['credit-notes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.accounting)['credit-notes']['post']>[0]
        options: Parameters<(typeof client.accounting)['credit-notes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.accounting)['credit-notes']['post']>[0]
            options: Parameters<(typeof client.accounting)['credit-notes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting['credit-notes'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingCreditNotesIdKey(
  params: Parameters<(typeof client.accounting)['credit-notes']>[0],
  options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/credit-notes/{id}', params, keyArgs] as const
}

export function useGetAccountingCreditNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['credit-notes']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCreditNotesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['credit-notes'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingCreditNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['credit-notes']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCreditNotesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['credit-notes'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAccountingCreditNotesIdKey() {
  return ['accounting', '/accounting/credit-notes/{id}', 'DELETE'] as const
}

export function useDeleteAccountingCreditNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['credit-notes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountingCreditNotesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting['credit-notes'](params).delete(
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

export function getPatchAccountingCreditNotesIdKey() {
  return ['accounting', '/accounting/credit-notes/{id}', 'PATCH'] as const
}

export function usePatchAccountingCreditNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['credit-notes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountingCreditNotesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['credit-notes']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['patch']>[0]
            options: Parameters<ReturnType<(typeof client.accounting)['credit-notes']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting['credit-notes'](params).patch(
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

export function getGetAccountingCustomersKey(
  options: Parameters<typeof client.accounting.customers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/customers', keyArgs] as const
}

export function useGetAccountingCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.customers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounting.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.accounting.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.accounting.customers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.customers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounting.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.accounting.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.accounting.customers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountingCustomersKey() {
  return ['accounting', '/accounting/customers', 'POST'] as const
}

export function usePostAccountingCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.customers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounting.customers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounting.customers.post>[0]
      options: Parameters<typeof client.accounting.customers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingCustomersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.accounting.customers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounting.customers.post>[0]
        options: Parameters<typeof client.accounting.customers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounting.customers.post>[0]
            options: Parameters<typeof client.accounting.customers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.customers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingCustomersIdKey(
  params: Parameters<typeof client.accounting.customers>[0],
  options: Parameters<ReturnType<typeof client.accounting.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/customers/{id}', params, keyArgs] as const
}

export function useGetAccountingCustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.accounting.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCustomersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingCustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.accounting.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingCustomersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAccountingCustomersIdKey() {
  return ['accounting', '/accounting/customers/{id}', 'DELETE'] as const
}

export function useDeleteAccountingCustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounting.customers>['delete']>[0]
        options: Parameters<ReturnType<typeof client.accounting.customers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountingCustomersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounting.customers>['delete']>[0]
        options: Parameters<ReturnType<typeof client.accounting.customers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.accounting.customers>['delete']>[0]
            options: Parameters<ReturnType<typeof client.accounting.customers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting
          .customers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAccountingCustomersIdKey() {
  return ['accounting', '/accounting/customers/{id}', 'PATCH'] as const
}

export function usePatchAccountingCustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounting.customers>['patch']>[0]
        options: Parameters<ReturnType<typeof client.accounting.customers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountingCustomersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.customers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounting.customers>['patch']>[0]
        options: Parameters<ReturnType<typeof client.accounting.customers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounting.customers>['patch']>[0]
            options: Parameters<ReturnType<typeof client.accounting.customers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting
          .customers(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingInvoiceItemsKey(
  options: Parameters<(typeof client.accounting)['invoice-items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/invoice-items', keyArgs] as const
}

export function useGetAccountingInvoiceItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['invoice-items']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['invoice-items']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.accounting)['invoice-items']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingInvoiceItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['invoice-items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['invoice-items'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingInvoiceItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['invoice-items']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['invoice-items']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.accounting)['invoice-items']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingInvoiceItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['invoice-items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['invoice-items'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountingInvoiceItemsKey() {
  return ['accounting', '/accounting/invoice-items', 'POST'] as const
}

export function usePostAccountingInvoiceItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['invoice-items']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['invoice-items']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.accounting)['invoice-items']['post']>[0]
      options: Parameters<(typeof client.accounting)['invoice-items']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingInvoiceItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['invoice-items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.accounting)['invoice-items']['post']>[0]
        options: Parameters<(typeof client.accounting)['invoice-items']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.accounting)['invoice-items']['post']>[0]
            options: Parameters<(typeof client.accounting)['invoice-items']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting['invoice-items'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingInvoiceItemsIdKey(
  params: Parameters<(typeof client.accounting)['invoice-items']>[0],
  options: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/invoice-items/{id}', params, keyArgs] as const
}

export function useGetAccountingInvoiceItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['invoice-items']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingInvoiceItemsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['invoice-items'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingInvoiceItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['invoice-items']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingInvoiceItemsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['invoice-items'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAccountingInvoiceItemsIdKey() {
  return ['accounting', '/accounting/invoice-items/{id}', 'DELETE'] as const
}

export function useDeleteAccountingInvoiceItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['invoice-items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountingInvoiceItemsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['delete']>[0]
            options: Parameters<
              ReturnType<(typeof client.accounting)['invoice-items']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting['invoice-items'](params).delete(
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

export function getPatchAccountingInvoiceItemsIdKey() {
  return ['accounting', '/accounting/invoice-items/{id}', 'PATCH'] as const
}

export function usePatchAccountingInvoiceItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['invoice-items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountingInvoiceItemsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['invoice-items']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['patch']>[0]
            options: Parameters<ReturnType<(typeof client.accounting)['invoice-items']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting['invoice-items'](params).patch(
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

export function getGetAccountingInvoicesKey(
  options: Parameters<typeof client.accounting.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/invoices', keyArgs] as const
}

export function useGetAccountingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.invoices.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounting.invoices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.accounting.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.accounting.invoices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.invoices.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounting.invoices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.accounting.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.accounting.invoices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountingInvoicesKey() {
  return ['accounting', '/accounting/invoices', 'POST'] as const
}

export function usePostAccountingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.invoices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounting.invoices.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounting.invoices.post>[0]
      options: Parameters<typeof client.accounting.invoices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingInvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.accounting.invoices.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounting.invoices.post>[0]
        options: Parameters<typeof client.accounting.invoices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounting.invoices.post>[0]
            options: Parameters<typeof client.accounting.invoices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.invoices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingInvoicesIdKey(
  params: Parameters<typeof client.accounting.invoices>[0],
  options: Parameters<ReturnType<typeof client.accounting.invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/invoices/{id}', params, keyArgs] as const
}

export function useGetAccountingInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.invoices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.accounting.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingInvoicesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.invoices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.accounting.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingInvoicesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAccountingInvoicesIdKey() {
  return ['accounting', '/accounting/invoices/{id}', 'DELETE'] as const
}

export function useDeleteAccountingInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounting.invoices>['delete']>[0]
        options: Parameters<ReturnType<typeof client.accounting.invoices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountingInvoicesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounting.invoices>['delete']>[0]
        options: Parameters<ReturnType<typeof client.accounting.invoices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.accounting.invoices>['delete']>[0]
            options: Parameters<ReturnType<typeof client.accounting.invoices>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting
          .invoices(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAccountingInvoicesIdKey() {
  return ['accounting', '/accounting/invoices/{id}', 'PATCH'] as const
}

export function usePatchAccountingInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounting.invoices>['patch']>[0]
        options: Parameters<ReturnType<typeof client.accounting.invoices>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountingInvoicesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.invoices>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounting.invoices>['patch']>[0]
        options: Parameters<ReturnType<typeof client.accounting.invoices>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounting.invoices>['patch']>[0]
            options: Parameters<ReturnType<typeof client.accounting.invoices>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting
          .invoices(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingJournalEntriesKey(
  options: Parameters<(typeof client.accounting)['journal-entries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/journal-entries', keyArgs] as const
}

export function useGetAccountingJournalEntries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['journal-entries']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['journal-entries']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.accounting)['journal-entries']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingJournalEntriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['journal-entries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['journal-entries'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingJournalEntries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['journal-entries']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['journal-entries']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.accounting)['journal-entries']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingJournalEntriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['journal-entries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['journal-entries'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountingJournalEntriesKey() {
  return ['accounting', '/accounting/journal-entries', 'POST'] as const
}

export function usePostAccountingJournalEntries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['journal-entries']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['journal-entries']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.accounting)['journal-entries']['post']>[0]
      options: Parameters<(typeof client.accounting)['journal-entries']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingJournalEntriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['journal-entries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.accounting)['journal-entries']['post']>[0]
        options: Parameters<(typeof client.accounting)['journal-entries']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.accounting)['journal-entries']['post']>[0]
            options: Parameters<(typeof client.accounting)['journal-entries']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting['journal-entries'].post(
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

export function getGetAccountingJournalEntriesIdKey(
  params: Parameters<(typeof client.accounting)['journal-entries']>[0],
  options: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/journal-entries/{id}', params, keyArgs] as const
}

export function useGetAccountingJournalEntriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['journal-entries']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingJournalEntriesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.accounting['journal-entries'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingJournalEntriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['journal-entries']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingJournalEntriesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.accounting['journal-entries'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAccountingJournalEntriesIdKey() {
  return ['accounting', '/accounting/journal-entries/{id}', 'DELETE'] as const
}

export function useDeleteAccountingJournalEntriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['journal-entries']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountingJournalEntriesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['delete']>[1]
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
              ReturnType<(typeof client.accounting)['journal-entries']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.accounting)['journal-entries']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting['journal-entries'](params).delete(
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

export function getPatchAccountingJournalEntriesIdKey() {
  return ['accounting', '/accounting/journal-entries/{id}', 'PATCH'] as const
}

export function usePatchAccountingJournalEntriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['journal-entries']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountingJournalEntriesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['journal-entries']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.accounting)['journal-entries']>['patch']>[0]
            options: Parameters<
              ReturnType<(typeof client.accounting)['journal-entries']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting['journal-entries'](params).patch(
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

export function getGetAccountingLedgerAccountsKey(
  options: Parameters<(typeof client.accounting)['ledger-accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/ledger-accounts', keyArgs] as const
}

export function useGetAccountingLedgerAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.accounting)['ledger-accounts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingLedgerAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['ledger-accounts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingLedgerAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.accounting)['ledger-accounts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingLedgerAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['ledger-accounts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountingLedgerAccountsKey() {
  return ['accounting', '/accounting/ledger-accounts', 'POST'] as const
}

export function usePostAccountingLedgerAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.accounting)['ledger-accounts']['post']>[0]
      options: Parameters<(typeof client.accounting)['ledger-accounts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingLedgerAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['ledger-accounts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.accounting)['ledger-accounts']['post']>[0]
        options: Parameters<(typeof client.accounting)['ledger-accounts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.accounting)['ledger-accounts']['post']>[0]
            options: Parameters<(typeof client.accounting)['ledger-accounts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting['ledger-accounts'].post(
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

export function getGetAccountingLedgerAccountsIdKey(
  params: Parameters<(typeof client.accounting)['ledger-accounts']>[0],
  options: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/ledger-accounts/{id}', params, keyArgs] as const
}

export function useGetAccountingLedgerAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['ledger-accounts']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingLedgerAccountsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.accounting['ledger-accounts'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingLedgerAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['ledger-accounts']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingLedgerAccountsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.accounting['ledger-accounts'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAccountingLedgerAccountsIdKey() {
  return ['accounting', '/accounting/ledger-accounts/{id}', 'DELETE'] as const
}

export function useDeleteAccountingLedgerAccountsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['ledger-accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountingLedgerAccountsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['delete']>[1]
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
              ReturnType<(typeof client.accounting)['ledger-accounts']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.accounting)['ledger-accounts']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting['ledger-accounts'](params).delete(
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

export function getPatchAccountingLedgerAccountsIdKey() {
  return ['accounting', '/accounting/ledger-accounts/{id}', 'PATCH'] as const
}

export function usePatchAccountingLedgerAccountsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['ledger-accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountingLedgerAccountsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['ledger-accounts']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.accounting)['ledger-accounts']>['patch']>[0]
            options: Parameters<
              ReturnType<(typeof client.accounting)['ledger-accounts']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting['ledger-accounts'](params).patch(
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

export function getGetAccountingPaymentsKey(
  options: Parameters<typeof client.accounting.payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/payments', keyArgs] as const
}

export function useGetAccountingPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.payments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounting.payments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.accounting.payments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingPaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.accounting.payments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.payments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounting.payments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.accounting.payments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingPaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.accounting.payments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountingPaymentsKey() {
  return ['accounting', '/accounting/payments', 'POST'] as const
}

export function usePostAccountingPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.payments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounting.payments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounting.payments.post>[0]
      options: Parameters<typeof client.accounting.payments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.accounting.payments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounting.payments.post>[0]
        options: Parameters<typeof client.accounting.payments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounting.payments.post>[0]
            options: Parameters<typeof client.accounting.payments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.payments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingPaymentsIdKey(
  params: Parameters<typeof client.accounting.payments>[0],
  options: Parameters<ReturnType<typeof client.accounting.payments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/payments/{id}', params, keyArgs] as const
}

export function useGetAccountingPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.payments>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.accounting.payments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingPaymentsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.payments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.payments>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.accounting.payments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingPaymentsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.payments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAccountingPaymentsIdKey() {
  return ['accounting', '/accounting/payments/{id}', 'DELETE'] as const
}

export function useDeleteAccountingPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounting.payments>['delete']>[0]
        options: Parameters<ReturnType<typeof client.accounting.payments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountingPaymentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounting.payments>['delete']>[0]
        options: Parameters<ReturnType<typeof client.accounting.payments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.accounting.payments>['delete']>[0]
            options: Parameters<ReturnType<typeof client.accounting.payments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting
          .payments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAccountingPaymentsIdKey() {
  return ['accounting', '/accounting/payments/{id}', 'PATCH'] as const
}

export function usePatchAccountingPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounting.payments>['patch']>[0]
        options: Parameters<ReturnType<typeof client.accounting.payments>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountingPaymentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.payments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounting.payments>['patch']>[0]
        options: Parameters<ReturnType<typeof client.accounting.payments>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounting.payments>['patch']>[0]
            options: Parameters<ReturnType<typeof client.accounting.payments>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting
          .payments(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingProfitAndLossKey(
  options: Parameters<(typeof client.accounting)['profit-and-loss']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/profit-and-loss', keyArgs] as const
}

export function useGetAccountingProfitAndLoss<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['profit-and-loss']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['profit-and-loss']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.accounting)['profit-and-loss']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingProfitAndLossKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['profit-and-loss']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['profit-and-loss'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingProfitAndLoss<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['profit-and-loss']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['profit-and-loss']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.accounting)['profit-and-loss']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingProfitAndLossKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['profit-and-loss']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['profit-and-loss'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountingSuppliersKey(
  options: Parameters<typeof client.accounting.suppliers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/suppliers', keyArgs] as const
}

export function useGetAccountingSuppliers<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.suppliers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounting.suppliers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.accounting.suppliers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingSuppliersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.accounting.suppliers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.suppliers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingSuppliers<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.suppliers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounting.suppliers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.accounting.suppliers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingSuppliersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.accounting.suppliers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.suppliers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountingSuppliersKey() {
  return ['accounting', '/accounting/suppliers', 'POST'] as const
}

export function usePostAccountingSuppliers<
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.suppliers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounting.suppliers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounting.suppliers.post>[0]
      options: Parameters<typeof client.accounting.suppliers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingSuppliersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.accounting.suppliers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounting.suppliers.post>[0]
        options: Parameters<typeof client.accounting.suppliers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounting.suppliers.post>[0]
            options: Parameters<typeof client.accounting.suppliers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting.suppliers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingSuppliersIdKey(
  params: Parameters<typeof client.accounting.suppliers>[0],
  options: Parameters<ReturnType<typeof client.accounting.suppliers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/suppliers/{id}', params, keyArgs] as const
}

export function useGetAccountingSuppliersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.suppliers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.accounting.suppliers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingSuppliersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.suppliers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingSuppliersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.suppliers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.accounting.suppliers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingSuppliersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting.suppliers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAccountingSuppliersIdKey() {
  return ['accounting', '/accounting/suppliers/{id}', 'DELETE'] as const
}

export function useDeleteAccountingSuppliersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.suppliers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounting.suppliers>['delete']>[0]
        options: Parameters<ReturnType<typeof client.accounting.suppliers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountingSuppliersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounting.suppliers>['delete']>[0]
        options: Parameters<ReturnType<typeof client.accounting.suppliers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.accounting.suppliers>['delete']>[0]
            options: Parameters<ReturnType<typeof client.accounting.suppliers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting
          .suppliers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAccountingSuppliersIdKey() {
  return ['accounting', '/accounting/suppliers/{id}', 'PATCH'] as const
}

export function usePatchAccountingSuppliersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounting.suppliers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounting.suppliers>['patch']>[0]
        options: Parameters<ReturnType<typeof client.accounting.suppliers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountingSuppliersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounting.suppliers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounting.suppliers>['patch']>[0]
        options: Parameters<ReturnType<typeof client.accounting.suppliers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounting.suppliers>['patch']>[0]
            options: Parameters<ReturnType<typeof client.accounting.suppliers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting
          .suppliers(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingTaxRatesKey(
  options: Parameters<(typeof client.accounting)['tax-rates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/tax-rates', keyArgs] as const
}

export function useGetAccountingTaxRates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['tax-rates']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['tax-rates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.accounting)['tax-rates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingTaxRatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['tax-rates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['tax-rates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingTaxRates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['tax-rates']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['tax-rates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.accounting)['tax-rates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingTaxRatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['tax-rates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['tax-rates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountingTaxRatesKey() {
  return ['accounting', '/accounting/tax-rates', 'POST'] as const
}

export function usePostAccountingTaxRates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.accounting)['tax-rates']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.accounting)['tax-rates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.accounting)['tax-rates']['post']>[0]
      options: Parameters<(typeof client.accounting)['tax-rates']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountingTaxRatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.accounting)['tax-rates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.accounting)['tax-rates']['post']>[0]
        options: Parameters<(typeof client.accounting)['tax-rates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.accounting)['tax-rates']['post']>[0]
            options: Parameters<(typeof client.accounting)['tax-rates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting['tax-rates'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountingTaxRatesIdKey(
  params: Parameters<(typeof client.accounting)['tax-rates']>[0],
  options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting/tax-rates/{id}', params, keyArgs] as const
}

export function useGetAccountingTaxRatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['tax-rates']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingTaxRatesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['tax-rates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountingTaxRatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['tax-rates']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountingTaxRatesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounting['tax-rates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAccountingTaxRatesIdKey() {
  return ['accounting', '/accounting/tax-rates/{id}', 'DELETE'] as const
}

export function useDeleteAccountingTaxRatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['tax-rates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountingTaxRatesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting['tax-rates'](params).delete(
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

export function getPatchAccountingTaxRatesIdKey() {
  return ['accounting', '/accounting/tax-rates/{id}', 'PATCH'] as const
}

export function usePatchAccountingTaxRatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounting)['tax-rates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountingTaxRatesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.accounting)['tax-rates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['patch']>[0]
            options: Parameters<ReturnType<(typeof client.accounting)['tax-rates']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounting['tax-rates'](params).patch(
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
