import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCompaniesKey() {
  return ['companies'] as const
}

export function getGetCompaniesCompanyIdConnectionsConnectionIdConnectionInfoBankFeedAccountsKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/connectionInfo/bankFeedAccounts',
    params,
    params2,
  ] as const
}

export function useGetCompaniesCompanyIdConnectionsConnectionIdConnectionInfoBankFeedAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['connectionInfo']['bankFeedAccounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['connections']
            >['connectionInfo']['bankFeedAccounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['connectionInfo']['bankFeedAccounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdConnectionsConnectionIdConnectionInfoBankFeedAccountsKey(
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
              ReturnType<typeof client.companies>['connections']
            >['connectionInfo']['bankFeedAccounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .connections(params2)
          .connectionInfo.bankFeedAccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdConnectionsConnectionIdConnectionInfoBankFeedAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['connectionInfo']['bankFeedAccounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['connections']
            >['connectionInfo']['bankFeedAccounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['connectionInfo']['bankFeedAccounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdConnectionsConnectionIdConnectionInfoBankFeedAccountsKey(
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
              ReturnType<typeof client.companies>['connections']
            >['connectionInfo']['bankFeedAccounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .connections(params2)
          .connectionInfo.bankFeedAccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCompaniesCompanyIdConnectionsConnectionIdConnectionInfoBankFeedAccountsKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/connectionInfo/bankFeedAccounts',
    'PUT',
  ] as const
}

export function usePutCompaniesCompanyIdConnectionsConnectionIdConnectionInfoBankFeedAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['connectionInfo']['bankFeedAccounts']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['connections']
            >['connectionInfo']['bankFeedAccounts']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['connections']
          >['connectionInfo']['bankFeedAccounts']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['connections']
          >['connectionInfo']['bankFeedAccounts']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutCompaniesCompanyIdConnectionsConnectionIdConnectionInfoBankFeedAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['connections']
            >['connectionInfo']['bankFeedAccounts']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['connections']
          >['connectionInfo']['bankFeedAccounts']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['connections']
          >['connectionInfo']['bankFeedAccounts']['put']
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
                ReturnType<typeof client.companies>['connections']
              >['connectionInfo']['bankFeedAccounts']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['connectionInfo']['bankFeedAccounts']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .connections(params2)
          .connectionInfo.bankFeedAccounts.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCompaniesCompanyIdConnectionsConnectionIdConnectionInfoBankFeedAccountsAccountIdKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/connectionInfo/bankFeedAccounts/{accountId}',
    'PATCH',
  ] as const
}

export function usePatchCompaniesCompanyIdConnectionsConnectionIdConnectionInfoBankFeedAccountsAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['connections']
          >['connectionInfo']['bankFeedAccounts']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['connectionInfo']['bankFeedAccounts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['connectionInfo']['bankFeedAccounts']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['connections']
            >['connectionInfo']['bankFeedAccounts']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['connections']
            >['connectionInfo']['bankFeedAccounts']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchCompaniesCompanyIdConnectionsConnectionIdConnectionInfoBankFeedAccountsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['connectionInfo']['bankFeedAccounts']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['connections']
            >['connectionInfo']['bankFeedAccounts']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['connections']
            >['connectionInfo']['bankFeedAccounts']
          >['patch']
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
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['connectionInfo']['bankFeedAccounts']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['connectionInfo']['bankFeedAccounts']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .connections(params2)
          .connectionInfo.bankFeedAccounts(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdBankTransactionsKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
    >['bankTransactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/bankAccounts/{accountId}/bankTransactions',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdBankTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
        >['bankTransactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
            >['bankTransactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
      >['bankTransactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdBankTransactionsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
            >['bankTransactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .connections(params2)
          .data.bankAccounts(params3)
          .bankTransactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdBankTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
        >['bankTransactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
            >['bankTransactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
      >['bankTransactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdConnectionsConnectionIdDataBankAccountsAccountIdBankTransactionsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.companies>['connections']>['data']['bankAccounts']
            >['bankTransactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .connections(params2)
          .data.bankAccounts(params3)
          .bankTransactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsAccountIdBankTransactionsKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/options/bankAccounts/{accountId}/bankTransactions',
    params,
    params2,
    params3,
  ] as const
}

export function useGetCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsAccountIdBankTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
        >['bankTransactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['options']['bankAccounts']
            >['bankTransactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
      >['bankTransactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsAccountIdBankTransactionsKey(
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
                ReturnType<typeof client.companies>['connections']
              >['options']['bankAccounts']
            >['bankTransactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .connections(params2)
          .options.bankAccounts(params3)
          .bankTransactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsAccountIdBankTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
        >['bankTransactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.companies>['connections']
              >['options']['bankAccounts']
            >['bankTransactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['connections']>['options']['bankAccounts']
      >['bankTransactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdConnectionsConnectionIdOptionsBankAccountsAccountIdBankTransactionsKey(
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
                ReturnType<typeof client.companies>['connections']
              >['options']['bankAccounts']
            >['bankTransactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .connections(params2)
          .options.bankAccounts(params3)
          .bankTransactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsAccountIdBankTransactionsKey() {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/push/bankAccounts/{accountId}/bankTransactions',
    'POST',
  ] as const
}

export function usePostCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsAccountIdBankTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
        >['bankTransactions']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
            >['bankTransactions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
          >['bankTransactions']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
          >['bankTransactions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostCompaniesCompanyIdConnectionsConnectionIdPushBankAccountsAccountIdBankTransactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
            >['bankTransactions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
          >['bankTransactions']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['connections']>['push']['bankAccounts']
          >['bankTransactions']['post']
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
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['bankAccounts']
              >['bankTransactions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['push']['bankAccounts']
              >['bankTransactions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .connections(params2)
          .push.bankAccounts(params3)
          .bankTransactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
