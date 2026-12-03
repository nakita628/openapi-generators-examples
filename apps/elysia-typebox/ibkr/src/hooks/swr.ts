import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getGwKey() {
  return ['gw'] as const
}

export function getOauth2Key() {
  return ['oauth2'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getGetGwApiV1AccountsKey(
  options?: Parameters<typeof client.gw.api.v1.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/accounts', keyArgs] as const
}

export function useGetGwApiV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.gw.api.v1.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.gw.api.v1.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1AccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.gw.api.v1.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.gw.api.v1.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.gw.api.v1.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1AccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.gw.api.v1.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGwApiV1AccountsKey() {
  return ['gw', '/gw/api/v1/accounts', 'POST'] as const
}

export function usePostGwApiV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.gw.api.v1.accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.gw.api.v1.accounts.post>[0]
      options?: Parameters<typeof client.gw.api.v1.accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1AccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.gw.api.v1.accounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.gw.api.v1.accounts.post>[0]
        options?: Parameters<typeof client.gw.api.v1.accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.gw.api.v1.accounts.post>[0]
            options?: Parameters<typeof client.gw.api.v1.accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1.accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchGwApiV1AccountsKey() {
  return ['gw', '/gw/api/v1/accounts', 'PATCH'] as const
}

export function usePatchGwApiV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.accounts.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.gw.api.v1.accounts.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.gw.api.v1.accounts.patch>[0]
      options?: Parameters<typeof client.gw.api.v1.accounts.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGwApiV1AccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.gw.api.v1.accounts.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.gw.api.v1.accounts.patch>[0]
        options?: Parameters<typeof client.gw.api.v1.accounts.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.gw.api.v1.accounts.patch>[0]
            options?: Parameters<typeof client.gw.api.v1.accounts.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1.accounts.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGwApiV1AccountsDocumentsKey() {
  return ['gw', '/gw/api/v1/accounts/documents', 'POST'] as const
}

export function usePostGwApiV1AccountsDocuments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.accounts.documents.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.accounts.documents.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.gw.api.v1.accounts.documents.post>[0]
      options?: Parameters<typeof client.gw.api.v1.accounts.documents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1AccountsDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.accounts.documents.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.gw.api.v1.accounts.documents.post>[0]
        options?: Parameters<typeof client.gw.api.v1.accounts.documents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.gw.api.v1.accounts.documents.post>[0]
            options?: Parameters<typeof client.gw.api.v1.accounts.documents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1.accounts.documents.post(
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

export function getGetGwApiV1AccountsAccountIdTasksKey(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/accounts/{accountId}/tasks', params, keyArgs] as const
}

export function useGetGwApiV1AccountsAccountIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1AccountsAccountIdTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.accounts(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1AccountsAccountIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1AccountsAccountIdTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.accounts(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGwApiV1AccountsAccountIdTasksKey() {
  return ['gw', '/gw/api/v1/accounts/{accountId}/tasks', 'POST'] as const
}

export function usePostGwApiV1AccountsAccountIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1AccountsAccountIdTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1
          .accounts(params)
          .tasks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchGwApiV1AccountsAccountIdTasksKey() {
  return ['gw', '/gw/api/v1/accounts/{accountId}/tasks', 'PATCH'] as const
}

export function usePatchGwApiV1AccountsAccountIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGwApiV1AccountsAccountIdTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1
          .accounts(params)
          .tasks.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGwApiV1BalancesQueryKey() {
  return ['gw', '/gw/api/v1/balances/query', 'POST'] as const
}

export function usePostGwApiV1BalancesQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.balances.query.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.balances.query.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.gw.api.v1.balances.query.post>[0]
      options?: Parameters<typeof client.gw.api.v1.balances.query.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1BalancesQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.balances.query.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.gw.api.v1.balances.query.post>[0]
        options?: Parameters<typeof client.gw.api.v1.balances.query.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.gw.api.v1.balances.query.post>[0]
            options?: Parameters<typeof client.gw.api.v1.balances.query.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1.balances.query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGwApiV1BankInstructionsKey() {
  return ['gw', '/gw/api/v1/bank-instructions', 'POST'] as const
}

export function usePostGwApiV1BankInstructions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1)['bank-instructions']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['bank-instructions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1BankInstructionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1)['bank-instructions']['post']>[0]
        options?: Parameters<(typeof client.gw.api.v1)['bank-instructions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v1)['bank-instructions']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1)['bank-instructions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1['bank-instructions'].post(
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

export function getPostGwApiV1BankInstructionsQueryKey() {
  return ['gw', '/gw/api/v1/bank-instructions/query', 'POST'] as const
}

export function usePostGwApiV1BankInstructionsQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions']['query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions']['query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1)['bank-instructions']['query']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['bank-instructions']['query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1BankInstructionsQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions']['query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1)['bank-instructions']['query']['post']>[0]
        options?: Parameters<(typeof client.gw.api.v1)['bank-instructions']['query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v1)['bank-instructions']['query']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1)['bank-instructions']['query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1['bank-instructions'].query.post(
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

export function getPostGwApiV1BankInstructionsBulkKey() {
  return ['gw', '/gw/api/v1/bank-instructions:bulk', 'POST'] as const
}

export function usePostGwApiV1BankInstructionsBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions:bulk']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions:bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1)['bank-instructions:bulk']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['bank-instructions:bulk']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1BankInstructionsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions:bulk']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1)['bank-instructions:bulk']['post']>[0]
        options?: Parameters<(typeof client.gw.api.v1)['bank-instructions:bulk']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v1)['bank-instructions:bulk']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1)['bank-instructions:bulk']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1['bank-instructions:bulk'].post(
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

export function getPostGwApiV1EchoSignedJwtKey() {
  return ['gw', '/gw/api/v1/echo/signed-jwt', 'POST'] as const
}

export function usePostGwApiV1EchoSignedJwt<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1.echo)['signed-jwt']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1.echo)['signed-jwt']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1.echo)['signed-jwt']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1.echo)['signed-jwt']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1EchoSignedJwtKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1.echo)['signed-jwt']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1.echo)['signed-jwt']['post']>[0]
        options?: Parameters<(typeof client.gw.api.v1.echo)['signed-jwt']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v1.echo)['signed-jwt']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1.echo)['signed-jwt']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1.echo['signed-jwt'].post(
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

export function getPostGwApiV1ExternalAssetTransfersKey() {
  return ['gw', '/gw/api/v1/external-asset-transfers', 'POST'] as const
}

export function usePostGwApiV1ExternalAssetTransfers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['external-asset-transfers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['external-asset-transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1)['external-asset-transfers']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['external-asset-transfers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1ExternalAssetTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['external-asset-transfers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1)['external-asset-transfers']['post']>[0]
        options?: Parameters<(typeof client.gw.api.v1)['external-asset-transfers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v1)['external-asset-transfers']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1)['external-asset-transfers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1['external-asset-transfers'].post(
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

export function getPostGwApiV1ExternalAssetTransfersBulkKey() {
  return ['gw', '/gw/api/v1/external-asset-transfers:bulk', 'POST'] as const
}

export function usePostGwApiV1ExternalAssetTransfersBulk<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1)['external-asset-transfers:bulk']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['external-asset-transfers:bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1)['external-asset-transfers:bulk']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['external-asset-transfers:bulk']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1ExternalAssetTransfersBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['external-asset-transfers:bulk']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1)['external-asset-transfers:bulk']['post']>[0]
        options?: Parameters<(typeof client.gw.api.v1)['external-asset-transfers:bulk']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v1)['external-asset-transfers:bulk']['post']>[0]
            options?: Parameters<
              (typeof client.gw.api.v1)['external-asset-transfers:bulk']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1['external-asset-transfers:bulk'].post(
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

export function getPostGwApiV1ExternalCashTransfersKey() {
  return ['gw', '/gw/api/v1/external-cash-transfers', 'POST'] as const
}

export function usePostGwApiV1ExternalCashTransfers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['external-cash-transfers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['external-cash-transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1)['external-cash-transfers']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['external-cash-transfers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1ExternalCashTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['external-cash-transfers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1)['external-cash-transfers']['post']>[0]
        options?: Parameters<(typeof client.gw.api.v1)['external-cash-transfers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v1)['external-cash-transfers']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1)['external-cash-transfers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1['external-cash-transfers'].post(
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

export function getPostGwApiV1ExternalCashTransfersQueryKey() {
  return ['gw', '/gw/api/v1/external-cash-transfers/query', 'POST'] as const
}

export function usePostGwApiV1ExternalCashTransfersQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1)['external-cash-transfers']['query']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['external-cash-transfers']['query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1)['external-cash-transfers']['query']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['external-cash-transfers']['query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1ExternalCashTransfersQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['external-cash-transfers']['query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1)['external-cash-transfers']['query']['post']>[0]
        options?: Parameters<
          (typeof client.gw.api.v1)['external-cash-transfers']['query']['post']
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
              (typeof client.gw.api.v1)['external-cash-transfers']['query']['post']
            >[0]
            options?: Parameters<
              (typeof client.gw.api.v1)['external-cash-transfers']['query']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1['external-cash-transfers'].query.post(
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

export function getPostGwApiV1ExternalCashTransfersBulkKey() {
  return ['gw', '/gw/api/v1/external-cash-transfers:bulk', 'POST'] as const
}

export function usePostGwApiV1ExternalCashTransfersBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['external-cash-transfers:bulk']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['external-cash-transfers:bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1)['external-cash-transfers:bulk']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['external-cash-transfers:bulk']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1ExternalCashTransfersBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['external-cash-transfers:bulk']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1)['external-cash-transfers:bulk']['post']>[0]
        options?: Parameters<(typeof client.gw.api.v1)['external-cash-transfers:bulk']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v1)['external-cash-transfers:bulk']['post']>[0]
            options?: Parameters<
              (typeof client.gw.api.v1)['external-cash-transfers:bulk']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1['external-cash-transfers:bulk'].post(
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

export function getPostGwApiV1InstructionsCancelKey() {
  return ['gw', '/gw/api/v1/instructions/cancel', 'POST'] as const
}

export function usePostGwApiV1InstructionsCancel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.instructions.cancel.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.instructions.cancel.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.gw.api.v1.instructions.cancel.post>[0]
      options?: Parameters<typeof client.gw.api.v1.instructions.cancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1InstructionsCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.instructions.cancel.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.gw.api.v1.instructions.cancel.post>[0]
        options?: Parameters<typeof client.gw.api.v1.instructions.cancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.gw.api.v1.instructions.cancel.post>[0]
            options?: Parameters<typeof client.gw.api.v1.instructions.cancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1.instructions.cancel.post(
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

export function getPostGwApiV1InstructionsCancelBulkKey() {
  return ['gw', '/gw/api/v1/instructions/cancel:bulk', 'POST'] as const
}

export function usePostGwApiV1InstructionsCancelBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1.instructions)['cancel:bulk']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1.instructions)['cancel:bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1.instructions)['cancel:bulk']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1.instructions)['cancel:bulk']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1InstructionsCancelBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1.instructions)['cancel:bulk']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1.instructions)['cancel:bulk']['post']>[0]
        options?: Parameters<(typeof client.gw.api.v1.instructions)['cancel:bulk']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v1.instructions)['cancel:bulk']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1.instructions)['cancel:bulk']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1.instructions['cancel:bulk'].post(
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

export function getPostGwApiV1InstructionsQueryKey() {
  return ['gw', '/gw/api/v1/instructions/query', 'POST'] as const
}

export function usePostGwApiV1InstructionsQuery<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.instructions.query.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.instructions.query.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.gw.api.v1.instructions.query.post>[0]
      options?: Parameters<typeof client.gw.api.v1.instructions.query.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1InstructionsQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.instructions.query.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.gw.api.v1.instructions.query.post>[0]
        options?: Parameters<typeof client.gw.api.v1.instructions.query.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.gw.api.v1.instructions.query.post>[0]
            options?: Parameters<typeof client.gw.api.v1.instructions.query.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1.instructions.query.post(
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

export function getPostGwApiV1InternalAssetTransfersKey() {
  return ['gw', '/gw/api/v1/internal-asset-transfers', 'POST'] as const
}

export function usePostGwApiV1InternalAssetTransfers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['internal-asset-transfers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['internal-asset-transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1)['internal-asset-transfers']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['internal-asset-transfers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1InternalAssetTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['internal-asset-transfers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1)['internal-asset-transfers']['post']>[0]
        options?: Parameters<(typeof client.gw.api.v1)['internal-asset-transfers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v1)['internal-asset-transfers']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1)['internal-asset-transfers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1['internal-asset-transfers'].post(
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

export function getPostGwApiV1InternalAssetTransfersBulkKey() {
  return ['gw', '/gw/api/v1/internal-asset-transfers:bulk', 'POST'] as const
}

export function usePostGwApiV1InternalAssetTransfersBulk<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1)['internal-asset-transfers:bulk']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['internal-asset-transfers:bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1)['internal-asset-transfers:bulk']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['internal-asset-transfers:bulk']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1InternalAssetTransfersBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['internal-asset-transfers:bulk']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1)['internal-asset-transfers:bulk']['post']>[0]
        options?: Parameters<(typeof client.gw.api.v1)['internal-asset-transfers:bulk']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v1)['internal-asset-transfers:bulk']['post']>[0]
            options?: Parameters<
              (typeof client.gw.api.v1)['internal-asset-transfers:bulk']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1['internal-asset-transfers:bulk'].post(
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

export function getPostGwApiV1InternalCashTransfersKey() {
  return ['gw', '/gw/api/v1/internal-cash-transfers', 'POST'] as const
}

export function usePostGwApiV1InternalCashTransfers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['internal-cash-transfers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['internal-cash-transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1)['internal-cash-transfers']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['internal-cash-transfers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1InternalCashTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['internal-cash-transfers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1)['internal-cash-transfers']['post']>[0]
        options?: Parameters<(typeof client.gw.api.v1)['internal-cash-transfers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v1)['internal-cash-transfers']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1)['internal-cash-transfers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1['internal-cash-transfers'].post(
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

export function getPostGwApiV1InternalCashTransfersBulkKey() {
  return ['gw', '/gw/api/v1/internal-cash-transfers:bulk', 'POST'] as const
}

export function usePostGwApiV1InternalCashTransfersBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['internal-cash-transfers:bulk']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['internal-cash-transfers:bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1)['internal-cash-transfers:bulk']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['internal-cash-transfers:bulk']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1InternalCashTransfersBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['internal-cash-transfers:bulk']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1)['internal-cash-transfers:bulk']['post']>[0]
        options?: Parameters<(typeof client.gw.api.v1)['internal-cash-transfers:bulk']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v1)['internal-cash-transfers:bulk']['post']>[0]
            options?: Parameters<
              (typeof client.gw.api.v1)['internal-cash-transfers:bulk']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1['internal-cash-transfers:bulk'].post(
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

export function getPostGwApiV1RestrictionsKey() {
  return ['gw', '/gw/api/v1/restrictions', 'POST'] as const
}

export function usePostGwApiV1Restrictions<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.restrictions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.gw.api.v1.restrictions.post>[0]
      options: Parameters<typeof client.gw.api.v1.restrictions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1RestrictionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.restrictions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.gw.api.v1.restrictions.post>[0]
        options: Parameters<typeof client.gw.api.v1.restrictions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.gw.api.v1.restrictions.post>[0]
            options: Parameters<typeof client.gw.api.v1.restrictions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1.restrictions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGwApiV1RestrictionsVerifyKey() {
  return ['gw', '/gw/api/v1/restrictions/verify', 'POST'] as const
}

export function usePostGwApiV1RestrictionsVerify<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.verify.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.verify.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.gw.api.v1.restrictions.verify.post>[0]
      options: Parameters<typeof client.gw.api.v1.restrictions.verify.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1RestrictionsVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.restrictions.verify.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.gw.api.v1.restrictions.verify.post>[0]
        options: Parameters<typeof client.gw.api.v1.restrictions.verify.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.gw.api.v1.restrictions.verify.post>[0]
            options: Parameters<typeof client.gw.api.v1.restrictions.verify.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1.restrictions.verify.post(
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

export function getPostGwApiV1SsoBrowserSessionsKey() {
  return ['gw', '/gw/api/v1/sso-browser-sessions', 'POST'] as const
}

export function usePostGwApiV1SsoBrowserSessions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['sso-browser-sessions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['sso-browser-sessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1)['sso-browser-sessions']['post']>[0]
      options: Parameters<(typeof client.gw.api.v1)['sso-browser-sessions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1SsoBrowserSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['sso-browser-sessions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1)['sso-browser-sessions']['post']>[0]
        options: Parameters<(typeof client.gw.api.v1)['sso-browser-sessions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v1)['sso-browser-sessions']['post']>[0]
            options: Parameters<(typeof client.gw.api.v1)['sso-browser-sessions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1['sso-browser-sessions'].post(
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

export function getPostGwApiV1SsoSessionsKey() {
  return ['gw', '/gw/api/v1/sso-sessions', 'POST'] as const
}

export function usePostGwApiV1SsoSessions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['sso-sessions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['sso-sessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1)['sso-sessions']['post']>[0]
      options: Parameters<(typeof client.gw.api.v1)['sso-sessions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1SsoSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['sso-sessions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1)['sso-sessions']['post']>[0]
        options: Parameters<(typeof client.gw.api.v1)['sso-sessions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v1)['sso-sessions']['post']>[0]
            options: Parameters<(typeof client.gw.api.v1)['sso-sessions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1['sso-sessions'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGwApiV1StatementsKey() {
  return ['gw', '/gw/api/v1/statements', 'POST'] as const
}

export function usePostGwApiV1Statements<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.statements.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.gw.api.v1.statements.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.gw.api.v1.statements.post>[0]
      options: Parameters<typeof client.gw.api.v1.statements.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1StatementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.statements.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.gw.api.v1.statements.post>[0]
        options: Parameters<typeof client.gw.api.v1.statements.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.gw.api.v1.statements.post>[0]
            options: Parameters<typeof client.gw.api.v1.statements.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1.statements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGwApiV1TaxDocumentsKey() {
  return ['gw', '/gw/api/v1/tax-documents', 'POST'] as const
}

export function usePostGwApiV1TaxDocuments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1)['tax-documents']['post']>[0]
      options: Parameters<(typeof client.gw.api.v1)['tax-documents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1TaxDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1)['tax-documents']['post']>[0]
        options: Parameters<(typeof client.gw.api.v1)['tax-documents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v1)['tax-documents']['post']>[0]
            options: Parameters<(typeof client.gw.api.v1)['tax-documents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1['tax-documents'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGwApiV1TaxVouchersKey() {
  return ['gw', '/gw/api/v1/tax-vouchers', 'POST'] as const
}

export function usePostGwApiV1TaxVouchers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1TaxVouchersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['post']>[0]
        options?: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1['tax-vouchers'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGwApiV1TradeConfirmationsKey() {
  return ['gw', '/gw/api/v1/trade-confirmations', 'POST'] as const
}

export function usePostGwApiV1TradeConfirmations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v1)['trade-confirmations']['post']>[0]
      options: Parameters<(typeof client.gw.api.v1)['trade-confirmations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV1TradeConfirmationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v1)['trade-confirmations']['post']>[0]
        options: Parameters<(typeof client.gw.api.v1)['trade-confirmations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v1)['trade-confirmations']['post']>[0]
            options: Parameters<(typeof client.gw.api.v1)['trade-confirmations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1['trade-confirmations'].post(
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

export function getPostGwApiV2ExternalAssetTransfersKey() {
  return ['gw', '/gw/api/v2/external-asset-transfers', 'POST'] as const
}

export function usePostGwApiV2ExternalAssetTransfers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v2)['external-asset-transfers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v2)['external-asset-transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v2)['external-asset-transfers']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v2)['external-asset-transfers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV2ExternalAssetTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v2)['external-asset-transfers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v2)['external-asset-transfers']['post']>[0]
        options?: Parameters<(typeof client.gw.api.v2)['external-asset-transfers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v2)['external-asset-transfers']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v2)['external-asset-transfers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v2['external-asset-transfers'].post(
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

export function getPostGwApiV2ExternalAssetTransfersBulkKey() {
  return ['gw', '/gw/api/v2/external-asset-transfers:bulk', 'POST'] as const
}

export function usePostGwApiV2ExternalAssetTransfersBulk<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v2)['external-asset-transfers:bulk']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v2)['external-asset-transfers:bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.gw.api.v2)['external-asset-transfers:bulk']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v2)['external-asset-transfers:bulk']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGwApiV2ExternalAssetTransfersBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v2)['external-asset-transfers:bulk']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.gw.api.v2)['external-asset-transfers:bulk']['post']>[0]
        options?: Parameters<(typeof client.gw.api.v2)['external-asset-transfers:bulk']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.gw.api.v2)['external-asset-transfers:bulk']['post']>[0]
            options?: Parameters<
              (typeof client.gw.api.v2)['external-asset-transfers:bulk']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v2['external-asset-transfers:bulk'].post(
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

export function getPostOauth2ApiV1TokenKey() {
  return ['oauth2', '/oauth2/api/v1/token', 'POST'] as const
}

export function usePostOauth2ApiV1Token<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.api.v1.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.api.v1.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth2.api.v1.token.post>[0]
      options?: Parameters<typeof client.oauth2.api.v1.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth2ApiV1TokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth2.api.v1.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth2.api.v1.token.post>[0]
        options?: Parameters<typeof client.oauth2.api.v1.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth2.api.v1.token.post>[0]
            options?: Parameters<typeof client.oauth2.api.v1.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2.api.v1.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiFaFaPresetGetKey() {
  return ['v1', '/v1/api/fa/fa-preset/get', 'POST'] as const
}

export function usePostV1ApiFaFaPresetGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa)['fa-preset']['get']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa)['fa-preset']['get']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.api.fa)['fa-preset']['get']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa)['fa-preset']['get']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiFaFaPresetGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.api.fa)['fa-preset']['get']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.api.fa)['fa-preset']['get']['post']>[0]
        options?: Parameters<(typeof client.v1.api.fa)['fa-preset']['get']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.api.fa)['fa-preset']['get']['post']>[0]
            options?: Parameters<(typeof client.v1.api.fa)['fa-preset']['get']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fa['fa-preset'].get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiFaFaPresetSaveKey() {
  return ['v1', '/v1/api/fa/fa-preset/save', 'POST'] as const
}

export function usePostV1ApiFaFaPresetSave<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa)['fa-preset']['save']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa)['fa-preset']['save']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.api.fa)['fa-preset']['save']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa)['fa-preset']['save']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiFaFaPresetSaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.api.fa)['fa-preset']['save']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.api.fa)['fa-preset']['save']['post']>[0]
        options?: Parameters<(typeof client.v1.api.fa)['fa-preset']['save']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.api.fa)['fa-preset']['save']['post']>[0]
            options?: Parameters<(typeof client.v1.api.fa)['fa-preset']['save']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fa['fa-preset'].save.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiFaIsFullMasterKey() {
  return ['v1', '/v1/api/fa/is-full-master', 'POST'] as const
}

export function usePostV1ApiFaIsFullMaster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa)['is-full-master']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa)['is-full-master']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.api.fa)['is-full-master']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa)['is-full-master']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiFaIsFullMasterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.api.fa)['is-full-master']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.api.fa)['is-full-master']['post']>[0]
        options?: Parameters<(typeof client.v1.api.fa)['is-full-master']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.api.fa)['is-full-master']['post']>[0]
            options?: Parameters<(typeof client.v1.api.fa)['is-full-master']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fa['is-full-master'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiFaModelAccountsDetailsKey() {
  return ['v1', '/v1/api/fa/model/accounts-details', 'POST'] as const
}

export function usePostV1ApiFaModelAccountsDetails<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa.model)['accounts-details']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa.model)['accounts-details']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.api.fa.model)['accounts-details']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa.model)['accounts-details']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiFaModelAccountsDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.api.fa.model)['accounts-details']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.api.fa.model)['accounts-details']['post']>[0]
        options?: Parameters<(typeof client.v1.api.fa.model)['accounts-details']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.api.fa.model)['accounts-details']['post']>[0]
            options?: Parameters<(typeof client.v1.api.fa.model)['accounts-details']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fa.model['accounts-details'].post(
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

export function getPostV1ApiFaModelCashAnalyzerKey() {
  return ['v1', '/v1/api/fa/model/cash-analyzer', 'POST'] as const
}

export function usePostV1ApiFaModelCashAnalyzer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa.model)['cash-analyzer']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa.model)['cash-analyzer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.api.fa.model)['cash-analyzer']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa.model)['cash-analyzer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiFaModelCashAnalyzerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.api.fa.model)['cash-analyzer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.api.fa.model)['cash-analyzer']['post']>[0]
        options?: Parameters<(typeof client.v1.api.fa.model)['cash-analyzer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.api.fa.model)['cash-analyzer']['post']>[0]
            options?: Parameters<(typeof client.v1.api.fa.model)['cash-analyzer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fa.model['cash-analyzer'].post(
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

export function getPostV1ApiFaModelInvestDivestKey() {
  return ['v1', '/v1/api/fa/model/invest-divest', 'POST'] as const
}

export function usePostV1ApiFaModelInvestDivest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa.model)['invest-divest']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa.model)['invest-divest']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.api.fa.model)['invest-divest']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa.model)['invest-divest']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiFaModelInvestDivestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.api.fa.model)['invest-divest']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.api.fa.model)['invest-divest']['post']>[0]
        options?: Parameters<(typeof client.v1.api.fa.model)['invest-divest']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.api.fa.model)['invest-divest']['post']>[0]
            options?: Parameters<(typeof client.v1.api.fa.model)['invest-divest']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fa.model['invest-divest'].post(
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

export function getPostV1ApiFaModelInvestDivestPositionsKey() {
  return ['v1', '/v1/api/fa/model/invest-divest-positions', 'POST'] as const
}

export function usePostV1ApiFaModelInvestDivestPositions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.api.fa.model)['invest-divest-positions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa.model)['invest-divest-positions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.api.fa.model)['invest-divest-positions']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa.model)['invest-divest-positions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiFaModelInvestDivestPositionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.api.fa.model)['invest-divest-positions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.api.fa.model)['invest-divest-positions']['post']>[0]
        options?: Parameters<(typeof client.v1.api.fa.model)['invest-divest-positions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.api.fa.model)['invest-divest-positions']['post']>[0]
            options?: Parameters<
              (typeof client.v1.api.fa.model)['invest-divest-positions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fa.model['invest-divest-positions'].post(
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

export function getPostV1ApiFaModelListKey() {
  return ['v1', '/v1/api/fa/model/list', 'POST'] as const
}

export function usePostV1ApiFaModelList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fa.model.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.fa.model.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.fa.model.list.post>[0]
      options?: Parameters<typeof client.v1.api.fa.model.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiFaModelListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.fa.model.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.fa.model.list.post>[0]
        options?: Parameters<typeof client.v1.api.fa.model.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.fa.model.list.post>[0]
            options?: Parameters<typeof client.v1.api.fa.model.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fa.model.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiFaModelPositionsKey() {
  return ['v1', '/v1/api/fa/model/positions', 'POST'] as const
}

export function usePostV1ApiFaModelPositions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.fa.model.positions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.fa.model.positions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.fa.model.positions.post>[0]
      options?: Parameters<typeof client.v1.api.fa.model.positions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiFaModelPositionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.fa.model.positions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.fa.model.positions.post>[0]
        options?: Parameters<typeof client.v1.api.fa.model.positions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.fa.model.positions.post>[0]
            options?: Parameters<typeof client.v1.api.fa.model.positions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fa.model.positions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiFaModelRebalanceToExistingTargetsKey() {
  return ['v1', '/v1/api/fa/model/rebalance/to-existing-targets', 'POST'] as const
}

export function usePostV1ApiFaModelRebalanceToExistingTargets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-existing-targets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-existing-targets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.api.fa.model.rebalance)['to-existing-targets']['post']>[0]
      options?: Parameters<
        (typeof client.v1.api.fa.model.rebalance)['to-existing-targets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiFaModelRebalanceToExistingTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-existing-targets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v1.api.fa.model.rebalance)['to-existing-targets']['post']
        >[0]
        options?: Parameters<
          (typeof client.v1.api.fa.model.rebalance)['to-existing-targets']['post']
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
              (typeof client.v1.api.fa.model.rebalance)['to-existing-targets']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.api.fa.model.rebalance)['to-existing-targets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fa.model.rebalance['to-existing-targets'].post(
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

export function getPostV1ApiFaModelRebalanceToNewTargetsKey() {
  return ['v1', '/v1/api/fa/model/rebalance/to-new-targets', 'POST'] as const
}

export function usePostV1ApiFaModelRebalanceToNewTargets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-new-targets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-new-targets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.api.fa.model.rebalance)['to-new-targets']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa.model.rebalance)['to-new-targets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiFaModelRebalanceToNewTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-new-targets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.api.fa.model.rebalance)['to-new-targets']['post']>[0]
        options?: Parameters<(typeof client.v1.api.fa.model.rebalance)['to-new-targets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.api.fa.model.rebalance)['to-new-targets']['post']>[0]
            options?: Parameters<
              (typeof client.v1.api.fa.model.rebalance)['to-new-targets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fa.model.rebalance['to-new-targets'].post(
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

export function getPostV1ApiFaModelRebalanceToSpecificTargetsKey() {
  return ['v1', '/v1/api/fa/model/rebalance/to-specific-targets', 'POST'] as const
}

export function usePostV1ApiFaModelRebalanceToSpecificTargets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-specific-targets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-specific-targets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.api.fa.model.rebalance)['to-specific-targets']['post']>[0]
      options?: Parameters<
        (typeof client.v1.api.fa.model.rebalance)['to-specific-targets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiFaModelRebalanceToSpecificTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-specific-targets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v1.api.fa.model.rebalance)['to-specific-targets']['post']
        >[0]
        options?: Parameters<
          (typeof client.v1.api.fa.model.rebalance)['to-specific-targets']['post']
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
              (typeof client.v1.api.fa.model.rebalance)['to-specific-targets']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.api.fa.model.rebalance)['to-specific-targets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fa.model.rebalance['to-specific-targets'].post(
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

export function getPostV1ApiFaModelSaveKey() {
  return ['v1', '/v1/api/fa/model/save', 'POST'] as const
}

export function usePostV1ApiFaModelSave<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fa.model.save.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.fa.model.save.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.fa.model.save.post>[0]
      options?: Parameters<typeof client.v1.api.fa.model.save.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiFaModelSaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.fa.model.save.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.fa.model.save.post>[0]
        options?: Parameters<typeof client.v1.api.fa.model.save.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.fa.model.save.post>[0]
            options?: Parameters<typeof client.v1.api.fa.model.save.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fa.model.save.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiFaModelSubmitTransfersKey() {
  return ['v1', '/v1/api/fa/model/submit-transfers', 'POST'] as const
}

export function usePostV1ApiFaModelSubmitTransfers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa.model)['submit-transfers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa.model)['submit-transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.api.fa.model)['submit-transfers']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa.model)['submit-transfers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiFaModelSubmitTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.api.fa.model)['submit-transfers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.api.fa.model)['submit-transfers']['post']>[0]
        options?: Parameters<(typeof client.v1.api.fa.model)['submit-transfers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.api.fa.model)['submit-transfers']['post']>[0]
            options?: Parameters<(typeof client.v1.api.fa.model)['submit-transfers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fa.model['submit-transfers'].post(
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

export function getPostV1ApiFaModelSummaryKey() {
  return ['v1', '/v1/api/fa/model/summary', 'POST'] as const
}

export function usePostV1ApiFaModelSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fa.model.summary.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.fa.model.summary.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.fa.model.summary.post>[0]
      options?: Parameters<typeof client.v1.api.fa.model.summary.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiFaModelSummaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.fa.model.summary.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.fa.model.summary.post>[0]
        options?: Parameters<typeof client.v1.api.fa.model.summary.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.fa.model.summary.post>[0]
            options?: Parameters<typeof client.v1.api.fa.model.summary.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fa.model.summary.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiFaModelTwsInvestDivestKey() {
  return ['v1', '/v1/api/fa/model/tws-invest-divest', 'POST'] as const
}

export function usePostV1ApiFaModelTwsInvestDivest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa.model)['tws-invest-divest']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa.model)['tws-invest-divest']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.api.fa.model)['tws-invest-divest']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa.model)['tws-invest-divest']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiFaModelTwsInvestDivestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.api.fa.model)['tws-invest-divest']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.api.fa.model)['tws-invest-divest']['post']>[0]
        options?: Parameters<(typeof client.v1.api.fa.model)['tws-invest-divest']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.api.fa.model)['tws-invest-divest']['post']>[0]
            options?: Parameters<(typeof client.v1.api.fa.model)['tws-invest-divest']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fa.model['tws-invest-divest'].post(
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

export function getPostV1ApiFyiDeliveryoptionsDeviceKey() {
  return ['v1', '/v1/api/fyi/deliveryoptions/device', 'POST'] as const
}

export function usePostV1ApiFyiDeliveryoptionsDevice<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.device.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.device.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.fyi.deliveryoptions.device.post>[0]
      options?: Parameters<typeof client.v1.api.fyi.deliveryoptions.device.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiFyiDeliveryoptionsDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.device.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.fyi.deliveryoptions.device.post>[0]
        options?: Parameters<typeof client.v1.api.fyi.deliveryoptions.device.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.fyi.deliveryoptions.device.post>[0]
            options?: Parameters<typeof client.v1.api.fyi.deliveryoptions.device.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fyi.deliveryoptions.device.post(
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

export function getPostV1ApiFyiSettingsTypecodeKey() {
  return ['v1', '/v1/api/fyi/settings/{typecode}', 'POST'] as const
}

export function usePostV1ApiFyiSettingsTypecode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.settings>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.fyi.settings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.settings>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.api.fyi.settings>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.api.fyi.settings>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiFyiSettingsTypecodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.settings>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.api.fyi.settings>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.api.fyi.settings>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.api.fyi.settings>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.api.fyi.settings>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fyi.settings(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiIserverAccountKey() {
  return ['v1', '/v1/api/iserver/account', 'POST'] as const
}

export function usePostV1ApiIserverAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.iserver.account.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.iserver.account.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.account.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.iserver.account.post>[0]
        options?: Parameters<typeof client.v1.api.iserver.account.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.iserver.account.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.account.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver.account.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ApiIserverAccountAllocationGroupKey() {
  return ['v1', '/v1/api/iserver/account/allocation/group'] as const
}

export function useGetV1ApiIserverAccountAllocationGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAllocationGroupKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.api.iserver.account.allocation.group.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverAccountAllocationGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAllocationGroupKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.api.iserver.account.allocation.group.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ApiIserverAccountAllocationGroupKey() {
  return ['v1', '/v1/api/iserver/account/allocation/group', 'PUT'] as const
}

export function usePutV1ApiIserverAccountAllocationGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.iserver.account.allocation.group.put>[0]
      options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ApiIserverAccountAllocationGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.iserver.account.allocation.group.put>[0]
        options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.iserver.account.allocation.group.put>[0]
            options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver.account.allocation.group.put(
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

export function getPostV1ApiIserverAccountAllocationGroupKey() {
  return ['v1', '/v1/api/iserver/account/allocation/group', 'POST'] as const
}

export function usePostV1ApiIserverAccountAllocationGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.iserver.account.allocation.group.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverAccountAllocationGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.iserver.account.allocation.group.post>[0]
        options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.iserver.account.allocation.group.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver.account.allocation.group.post(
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

export function getPostV1ApiIserverAccountAllocationGroupDeleteKey() {
  return ['v1', '/v1/api/iserver/account/allocation/group/delete', 'POST'] as const
}

export function usePostV1ApiIserverAccountAllocationGroupDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.iserver.account.allocation.group.delete.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverAccountAllocationGroupDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.iserver.account.allocation.group.delete.post>[0]
        options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.iserver.account.allocation.group.delete.post>[0]
            options?: Parameters<
              typeof client.v1.api.iserver.account.allocation.group.delete.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver.account.allocation.group.delete.post(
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

export function getPostV1ApiIserverAccountAllocationGroupSingleKey() {
  return ['v1', '/v1/api/iserver/account/allocation/group/single', 'POST'] as const
}

export function usePostV1ApiIserverAccountAllocationGroupSingle<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.single.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.single.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.iserver.account.allocation.group.single.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.single.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverAccountAllocationGroupSingleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.single.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.iserver.account.allocation.group.single.post>[0]
        options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.single.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.iserver.account.allocation.group.single.post>[0]
            options?: Parameters<
              typeof client.v1.api.iserver.account.allocation.group.single.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver.account.allocation.group.single.post(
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

export function getGetV1ApiIserverAccountAllocationPresetsKey() {
  return ['v1', '/v1/api/iserver/account/allocation/presets'] as const
}

export function useGetV1ApiIserverAccountAllocationPresets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.account.allocation.presets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAllocationPresetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.api.iserver.account.allocation.presets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverAccountAllocationPresets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.account.allocation.presets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAllocationPresetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.api.iserver.account.allocation.presets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ApiIserverAccountAllocationPresetsKey() {
  return ['v1', '/v1/api/iserver/account/allocation/presets', 'POST'] as const
}

export function usePostV1ApiIserverAccountAllocationPresets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.iserver.account.allocation.presets.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.account.allocation.presets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverAccountAllocationPresetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.iserver.account.allocation.presets.post>[0]
        options?: Parameters<typeof client.v1.api.iserver.account.allocation.presets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.iserver.account.allocation.presets.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.account.allocation.presets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver.account.allocation.presets.post(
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

export function getPostV1ApiIserverAccountAccountIdAlertKey() {
  return ['v1', '/v1/api/iserver/account/{accountId}/alert', 'POST'] as const
}

export function usePostV1ApiIserverAccountAccountIdAlert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.api.iserver.account>['alert']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.api.iserver.account>['alert']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverAccountAccountIdAlertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.api.iserver.account>['alert']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.api.iserver.account>['alert']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.api.iserver.account>['alert']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.api.iserver.account>['alert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .alert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiIserverAccountAccountIdAlertActivateKey() {
  return ['v1', '/v1/api/iserver/account/{accountId}/alert/activate', 'POST'] as const
}

export function usePostV1ApiIserverAccountAccountIdAlertActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']['activate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']['activate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.api.iserver.account>['alert']['activate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.api.iserver.account>['alert']['activate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverAccountAccountIdAlertActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']['activate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.api.iserver.account>['alert']['activate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.api.iserver.account>['alert']['activate']['post']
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
              ReturnType<typeof client.v1.api.iserver.account>['alert']['activate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.api.iserver.account>['alert']['activate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .alert.activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiIserverAccountAccountIdOrderOrderIdKey() {
  return ['v1', '/v1/api/iserver/account/{accountId}/order/{orderId}', 'POST'] as const
}

export function usePostV1ApiIserverAccountAccountIdOrderOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  params2: Parameters<ReturnType<typeof client.v1.api.iserver.account>['order']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverAccountAccountIdOrderOrderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['post']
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
              ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .order(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ApiIserverAccountAccountIdOrderOrderIdKey() {
  return ['v1', '/v1/api/iserver/account/{accountId}/order/{orderId}', 'DELETE'] as const
}

export function useDeleteV1ApiIserverAccountAccountIdOrderOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  params2: Parameters<ReturnType<typeof client.v1.api.iserver.account>['order']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ApiIserverAccountAccountIdOrderOrderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .order(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiIserverAccountAccountIdOrdersKey() {
  return ['v1', '/v1/api/iserver/account/{accountId}/orders', 'POST'] as const
}

export function usePostV1ApiIserverAccountAccountIdOrders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverAccountAccountIdOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.api.iserver.account>['orders']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiIserverAccountAccountIdOrdersWhatifKey() {
  return ['v1', '/v1/api/iserver/account/{accountId}/orders/whatif', 'POST'] as const
}

export function usePostV1ApiIserverAccountAccountIdOrdersWhatif<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['whatif']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['whatif']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.api.iserver.account>['orders']['whatif']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.api.iserver.account>['orders']['whatif']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverAccountAccountIdOrdersWhatifKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['whatif']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.api.iserver.account>['orders']['whatif']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.api.iserver.account>['orders']['whatif']['post']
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
              ReturnType<typeof client.v1.api.iserver.account>['orders']['whatif']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.api.iserver.account>['orders']['whatif']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .orders.whatif.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiIserverAccountModelCodeOrdersKey() {
  return ['v1', '/v1/api/iserver/account/{modelCode}/orders', 'POST'] as const
}

export function usePostV1ApiIserverAccountModelCodeOrders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverAccountModelCodeOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.api.iserver.account>['orders']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiIserverAuthSsodhInitKey() {
  return ['v1', '/v1/api/iserver/auth/ssodh/init', 'POST'] as const
}

export function usePostV1ApiIserverAuthSsodhInit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.auth.ssodh.init.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.auth.ssodh.init.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.iserver.auth.ssodh.init.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.auth.ssodh.init.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverAuthSsodhInitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.auth.ssodh.init.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.iserver.auth.ssodh.init.post>[0]
        options?: Parameters<typeof client.v1.api.iserver.auth.ssodh.init.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.iserver.auth.ssodh.init.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.auth.ssodh.init.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver.auth.ssodh.init.post(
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

export function getPostV1ApiIserverAuthStatusKey() {
  return ['v1', '/v1/api/iserver/auth/status', 'POST'] as const
}

export function usePostV1ApiIserverAuthStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.auth.status.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.auth.status.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.api.iserver.auth.status.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.auth.status.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverAuthStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.auth.status.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.api.iserver.auth.status.post>[0]
        options?: Parameters<typeof client.v1.api.iserver.auth.status.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.api.iserver.auth.status.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.auth.status.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver.auth.status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiIserverContractRulesKey() {
  return ['v1', '/v1/api/iserver/contract/rules', 'POST'] as const
}

export function usePostV1ApiIserverContractRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.contract.rules.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.contract.rules.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.iserver.contract.rules.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.contract.rules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverContractRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.contract.rules.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.iserver.contract.rules.post>[0]
        options?: Parameters<typeof client.v1.api.iserver.contract.rules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.iserver.contract.rules.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.contract.rules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver.contract.rules.post(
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

export function getPostV1ApiIserverDynaccountKey() {
  return ['v1', '/v1/api/iserver/dynaccount', 'POST'] as const
}

export function usePostV1ApiIserverDynaccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.dynaccount.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.dynaccount.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.iserver.dynaccount.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.dynaccount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverDynaccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.dynaccount.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.iserver.dynaccount.post>[0]
        options?: Parameters<typeof client.v1.api.iserver.dynaccount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.iserver.dynaccount.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.dynaccount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver.dynaccount.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiIserverMarketdataUnsubscribeKey() {
  return ['v1', '/v1/api/iserver/marketdata/unsubscribe', 'POST'] as const
}

export function usePostV1ApiIserverMarketdataUnsubscribe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribe.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribe.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.iserver.marketdata.unsubscribe.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.marketdata.unsubscribe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverMarketdataUnsubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribe.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.iserver.marketdata.unsubscribe.post>[0]
        options?: Parameters<typeof client.v1.api.iserver.marketdata.unsubscribe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.iserver.marketdata.unsubscribe.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.marketdata.unsubscribe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver.marketdata.unsubscribe.post(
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

export function getPostV1ApiIserverNotificationKey() {
  return ['v1', '/v1/api/iserver/notification', 'POST'] as const
}

export function usePostV1ApiIserverNotification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.notification.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.notification.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.iserver.notification.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.notification.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverNotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.notification.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.iserver.notification.post>[0]
        options?: Parameters<typeof client.v1.api.iserver.notification.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.iserver.notification.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.notification.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver.notification.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiIserverQuestionsSuppressKey() {
  return ['v1', '/v1/api/iserver/questions/suppress', 'POST'] as const
}

export function usePostV1ApiIserverQuestionsSuppress<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.questions.suppress.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.questions.suppress.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.iserver.questions.suppress.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.questions.suppress.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverQuestionsSuppressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.questions.suppress.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.iserver.questions.suppress.post>[0]
        options?: Parameters<typeof client.v1.api.iserver.questions.suppress.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.iserver.questions.suppress.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.questions.suppress.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver.questions.suppress.post(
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

export function getPostV1ApiIserverQuestionsSuppressResetKey() {
  return ['v1', '/v1/api/iserver/questions/suppress/reset', 'POST'] as const
}

export function usePostV1ApiIserverQuestionsSuppressReset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.questions.suppress.reset.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.questions.suppress.reset.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.api.iserver.questions.suppress.reset.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.questions.suppress.reset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverQuestionsSuppressResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.questions.suppress.reset.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.api.iserver.questions.suppress.reset.post>[0]
        options?: Parameters<typeof client.v1.api.iserver.questions.suppress.reset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.api.iserver.questions.suppress.reset.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.questions.suppress.reset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver.questions.suppress.reset.post(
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

export function getPostV1ApiIserverReplyReplyIdKey() {
  return ['v1', '/v1/api/iserver/reply/{replyId}', 'POST'] as const
}

export function usePostV1ApiIserverReplyReplyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.reply>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.reply>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.reply>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.api.iserver.reply>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.api.iserver.reply>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverReplyReplyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.reply>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.api.iserver.reply>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.api.iserver.reply>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.api.iserver.reply>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.api.iserver.reply>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver
          .reply(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiIserverScannerRunKey() {
  return ['v1', '/v1/api/iserver/scanner/run', 'POST'] as const
}

export function usePostV1ApiIserverScannerRun<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.scanner.run.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.scanner.run.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.iserver.scanner.run.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.scanner.run.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverScannerRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.scanner.run.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.iserver.scanner.run.post>[0]
        options?: Parameters<typeof client.v1.api.iserver.scanner.run.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.iserver.scanner.run.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.scanner.run.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver.scanner.run.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ApiIserverSecdefSearchKey(
  options?: Parameters<typeof client.v1.api.iserver.secdef.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/secdef/search', keyArgs] as const
}

export function useGetV1ApiIserverSecdefSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.secdef.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverSecdefSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.secdef.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverSecdefSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.secdef.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverSecdefSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.secdef.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ApiIserverSecdefSearchKey() {
  return ['v1', '/v1/api/iserver/secdef/search', 'POST'] as const
}

export function usePostV1ApiIserverSecdefSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.iserver.secdef.search.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.secdef.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverSecdefSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.iserver.secdef.search.post>[0]
        options?: Parameters<typeof client.v1.api.iserver.secdef.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.iserver.secdef.search.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.secdef.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver.secdef.search.post(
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

export function getGetV1ApiIserverWatchlistKey(
  options: Parameters<typeof client.v1.api.iserver.watchlist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/watchlist', keyArgs] as const
}

export function useGetV1ApiIserverWatchlist<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.iserver.watchlist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverWatchlistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.watchlist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverWatchlist<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.iserver.watchlist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverWatchlistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.watchlist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ApiIserverWatchlistKey() {
  return ['v1', '/v1/api/iserver/watchlist', 'POST'] as const
}

export function usePostV1ApiIserverWatchlist<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.iserver.watchlist.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.watchlist.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiIserverWatchlistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.iserver.watchlist.post>[0]
        options?: Parameters<typeof client.v1.api.iserver.watchlist.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.iserver.watchlist.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.watchlist.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver.watchlist.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ApiIserverWatchlistKey() {
  return ['v1', '/v1/api/iserver/watchlist', 'DELETE'] as const
}

export function useDeleteV1ApiIserverWatchlist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.api.iserver.watchlist.delete>[0]
      options: Parameters<typeof client.v1.api.iserver.watchlist.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ApiIserverWatchlistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.api.iserver.watchlist.delete>[0]
        options: Parameters<typeof client.v1.api.iserver.watchlist.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.api.iserver.watchlist.delete>[0]
            options: Parameters<typeof client.v1.api.iserver.watchlist.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver.watchlist.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiLogoutKey() {
  return ['v1', '/v1/api/logout', 'POST'] as const
}

export function usePostV1ApiLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.logout.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.logout.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.api.logout.post>[0]
      options?: Parameters<typeof client.v1.api.logout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiLogoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.api.logout.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.api.logout.post>[0]
        options?: Parameters<typeof client.v1.api.logout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.api.logout.post>[0]
            options?: Parameters<typeof client.v1.api.logout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.logout.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiOauthAccessTokenKey() {
  return ['v1', '/v1/api/oauth/access_token', 'POST'] as const
}

export function usePostV1ApiOauthAccessToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.oauth.access_token.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.oauth.access_token.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.api.oauth.access_token.post>[0]
      options?: Parameters<typeof client.v1.api.oauth.access_token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiOauthAccessTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.oauth.access_token.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.api.oauth.access_token.post>[0]
        options?: Parameters<typeof client.v1.api.oauth.access_token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.api.oauth.access_token.post>[0]
            options?: Parameters<typeof client.v1.api.oauth.access_token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.oauth.access_token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiOauthLiveSessionTokenKey() {
  return ['v1', '/v1/api/oauth/live_session_token', 'POST'] as const
}

export function usePostV1ApiOauthLiveSessionToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.oauth.live_session_token.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.oauth.live_session_token.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.api.oauth.live_session_token.post>[0]
      options?: Parameters<typeof client.v1.api.oauth.live_session_token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiOauthLiveSessionTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.oauth.live_session_token.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.api.oauth.live_session_token.post>[0]
        options?: Parameters<typeof client.v1.api.oauth.live_session_token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.api.oauth.live_session_token.post>[0]
            options?: Parameters<typeof client.v1.api.oauth.live_session_token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.oauth.live_session_token.post(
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

export function getPostV1ApiOauthRequestTokenKey() {
  return ['v1', '/v1/api/oauth/request_token', 'POST'] as const
}

export function usePostV1ApiOauthRequestToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.oauth.request_token.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.oauth.request_token.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.api.oauth.request_token.post>[0]
      options?: Parameters<typeof client.v1.api.oauth.request_token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiOauthRequestTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.oauth.request_token.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.api.oauth.request_token.post>[0]
        options?: Parameters<typeof client.v1.api.oauth.request_token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.api.oauth.request_token.post>[0]
            options?: Parameters<typeof client.v1.api.oauth.request_token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.oauth.request_token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiPaAllocationKey() {
  return ['v1', '/v1/api/pa/allocation', 'POST'] as const
}

export function usePostV1ApiPaAllocation<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.pa.allocation.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.pa.allocation.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.pa.allocation.post>[0]
      options?: Parameters<typeof client.v1.api.pa.allocation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiPaAllocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.pa.allocation.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.pa.allocation.post>[0]
        options?: Parameters<typeof client.v1.api.pa.allocation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.pa.allocation.post>[0]
            options?: Parameters<typeof client.v1.api.pa.allocation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.pa.allocation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiPaAllperiodsKey() {
  return ['v1', '/v1/api/pa/allperiods', 'POST'] as const
}

export function usePostV1ApiPaAllperiods<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.pa.allperiods.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.pa.allperiods.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.pa.allperiods.post>[0]
      options?: Parameters<typeof client.v1.api.pa.allperiods.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiPaAllperiodsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.pa.allperiods.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.pa.allperiods.post>[0]
        options?: Parameters<typeof client.v1.api.pa.allperiods.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.pa.allperiods.post>[0]
            options?: Parameters<typeof client.v1.api.pa.allperiods.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.pa.allperiods.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiPaPerformanceKey() {
  return ['v1', '/v1/api/pa/performance', 'POST'] as const
}

export function usePostV1ApiPaPerformance<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.pa.performance.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.pa.performance.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.pa.performance.post>[0]
      options?: Parameters<typeof client.v1.api.pa.performance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiPaPerformanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.pa.performance.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.pa.performance.post>[0]
        options?: Parameters<typeof client.v1.api.pa.performance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.pa.performance.post>[0]
            options?: Parameters<typeof client.v1.api.pa.performance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.pa.performance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiPaTransactionsKey() {
  return ['v1', '/v1/api/pa/transactions', 'POST'] as const
}

export function usePostV1ApiPaTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.pa.transactions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.pa.transactions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.api.pa.transactions.post>[0]
      options?: Parameters<typeof client.v1.api.pa.transactions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiPaTransactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.pa.transactions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.api.pa.transactions.post>[0]
        options?: Parameters<typeof client.v1.api.pa.transactions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.api.pa.transactions.post>[0]
            options?: Parameters<typeof client.v1.api.pa.transactions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.pa.transactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiPortfolioAccountIdPositionsInvalidateKey() {
  return ['v1', '/v1/api/portfolio/{accountId}/positions/invalidate', 'POST'] as const
}

export function usePostV1ApiPortfolioAccountIdPositionsInvalidate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']['invalidate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']['invalidate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.api.portfolio>['positions']['invalidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.api.portfolio>['positions']['invalidate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiPortfolioAccountIdPositionsInvalidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']['invalidate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.api.portfolio>['positions']['invalidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.api.portfolio>['positions']['invalidate']['post']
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
              ReturnType<typeof client.v1.api.portfolio>['positions']['invalidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.api.portfolio>['positions']['invalidate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api
          .portfolio(params)
          .positions.invalidate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiTickleKey() {
  return ['v1', '/v1/api/tickle', 'POST'] as const
}

export function usePostV1ApiTickle<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.tickle.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.tickle.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.api.tickle.post>[0]
      options?: Parameters<typeof client.v1.api.tickle.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiTickleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.api.tickle.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.api.tickle.post>[0]
        options?: Parameters<typeof client.v1.api.tickle.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.api.tickle.post>[0]
            options?: Parameters<typeof client.v1.api.tickle.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.tickle.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGwApiV1AccountsAccountIdStatusKey(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
) {
  return ['gw', '/gw/api/v1/accounts/{accountId}/status', params] as const
}

export function useGetGwApiV1AccountsAccountIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1AccountsAccountIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.accounts(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1AccountsAccountIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1AccountsAccountIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.accounts(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchGwApiV1AccountsAccountIdStatusKey() {
  return ['gw', '/gw/api/v1/accounts/{accountId}/status', 'PATCH'] as const
}

export function usePatchGwApiV1AccountsAccountIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['status']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['status']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGwApiV1AccountsAccountIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['status']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['status']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['status']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['status']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1
          .accounts(params)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGwApiV1RequestsRequestIdStatusKey(
  params: Parameters<typeof client.gw.api.v1.requests>[0],
  options: Parameters<ReturnType<typeof client.gw.api.v1.requests>['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/requests/{requestId}/status', params, keyArgs] as const
}

export function useGetGwApiV1RequestsRequestIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.requests>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.gw.api.v1.requests>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1RequestsRequestIdStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.requests(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1RequestsRequestIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.requests>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.gw.api.v1.requests>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1RequestsRequestIdStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.requests(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchGwApiV1RequestsRequestIdStatusKey() {
  return ['gw', '/gw/api/v1/requests/{requestId}/status', 'PATCH'] as const
}

export function usePatchGwApiV1RequestsRequestIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gw.api.v1.requests>['status']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.gw.api.v1.requests>['status']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGwApiV1RequestsRequestIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gw.api.v1.requests>['status']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.gw.api.v1.requests>['status']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.gw.api.v1.requests>['status']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.gw.api.v1.requests>['status']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gw.api.v1
          .requests(params)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGwApiV1AccountsLoginMessagesKey(
  options: Parameters<(typeof client.gw.api.v1.accounts)['login-messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/accounts/login-messages', keyArgs] as const
}

export function useGetGwApiV1AccountsLoginMessages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1.accounts)['login-messages']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1.accounts)['login-messages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.gw.api.v1.accounts)['login-messages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1AccountsLoginMessagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1.accounts)['login-messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.accounts['login-messages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1AccountsLoginMessages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1.accounts)['login-messages']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1.accounts)['login-messages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.gw.api.v1.accounts)['login-messages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1AccountsLoginMessagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1.accounts)['login-messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.accounts['login-messages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1AccountsStatusKey(
  options: Parameters<typeof client.gw.api.v1.accounts.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/accounts/status', keyArgs] as const
}

export function useGetGwApiV1AccountsStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.accounts.status.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.accounts.status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.gw.api.v1.accounts.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1AccountsStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.accounts.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.accounts.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1AccountsStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.accounts.status.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.accounts.status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.gw.api.v1.accounts.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1AccountsStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.accounts.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.accounts.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1AccountsAccountIdDetailsKey(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
) {
  return ['gw', '/gw/api/v1/accounts/{accountId}/details', params] as const
}

export function useGetGwApiV1AccountsAccountIdDetails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['details']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1AccountsAccountIdDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.accounts(params).details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1AccountsAccountIdDetails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['details']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1AccountsAccountIdDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.accounts(params).details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1AccountsAccountIdKycKey(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
) {
  return ['gw', '/gw/api/v1/accounts/{accountId}/kyc', params] as const
}

export function useGetGwApiV1AccountsAccountIdKyc<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['kyc']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['kyc']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['kyc']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1AccountsAccountIdKycKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['kyc']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.accounts(params).kyc.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1AccountsAccountIdKyc<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['kyc']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['kyc']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['kyc']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1AccountsAccountIdKycKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['kyc']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.accounts(params).kyc.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1AccountsAccountIdLoginMessagesKey(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['login-messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/accounts/{accountId}/login-messages', params, keyArgs] as const
}

export function useGetGwApiV1AccountsAccountIdLoginMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['login-messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['login-messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['login-messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1AccountsAccountIdLoginMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['login-messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1
          .accounts(params)
          ['login-messages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1AccountsAccountIdLoginMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['login-messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['login-messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['login-messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1AccountsAccountIdLoginMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['login-messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1
          .accounts(params)
          ['login-messages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1ClientInstructionsClientInstructionIdKey(
  params: Parameters<(typeof client.gw.api.v1)['client-instructions']>[0],
) {
  return ['gw', '/gw/api/v1/client-instructions/{clientInstructionId}', params] as const
}

export function useGetGwApiV1ClientInstructionsClientInstructionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gw.api.v1)['client-instructions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gw.api.v1)['client-instructions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['client-instructions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.gw.api.v1)['client-instructions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1ClientInstructionsClientInstructionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['client-instructions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.gw.api.v1['client-instructions'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1ClientInstructionsClientInstructionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gw.api.v1)['client-instructions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gw.api.v1)['client-instructions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['client-instructions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.gw.api.v1)['client-instructions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1ClientInstructionsClientInstructionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['client-instructions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.gw.api.v1['client-instructions'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1EchoHttpsKey() {
  return ['gw', '/gw/api/v1/echo/https'] as const
}

export function useGetGwApiV1EchoHttps<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.echo.https.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.gw.api.v1.echo.https.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.gw.api.v1.echo.https.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGwApiV1EchoHttpsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.gw.api.v1.echo.https.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.echo.https.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1EchoHttps<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.echo.https.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.gw.api.v1.echo.https.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.gw.api.v1.echo.https.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGwApiV1EchoHttpsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.gw.api.v1.echo.https.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.echo.https.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1EnumerationsComplexAssetTransferKey(
  options: Parameters<(typeof client.gw.api.v1.enumerations)['complex-asset-transfer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/enumerations/complex-asset-transfer', keyArgs] as const
}

export function useGetGwApiV1EnumerationsComplexAssetTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1.enumerations)['complex-asset-transfer']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1.enumerations)['complex-asset-transfer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.gw.api.v1.enumerations)['complex-asset-transfer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1EnumerationsComplexAssetTransferKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.gw.api.v1.enumerations)['complex-asset-transfer']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.gw.api.v1.enumerations['complex-asset-transfer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1EnumerationsComplexAssetTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1.enumerations)['complex-asset-transfer']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1.enumerations)['complex-asset-transfer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.gw.api.v1.enumerations)['complex-asset-transfer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1EnumerationsComplexAssetTransferKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.gw.api.v1.enumerations)['complex-asset-transfer']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.gw.api.v1.enumerations['complex-asset-transfer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1EnumerationsEnumerationTypeKey(
  params: Parameters<typeof client.gw.api.v1.enumerations>[0],
  options?: Parameters<ReturnType<typeof client.gw.api.v1.enumerations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/enumerations/{enumerationType}', params, keyArgs] as const
}

export function useGetGwApiV1EnumerationsEnumerationType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.enumerations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.enumerations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.enumerations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gw.api.v1.enumerations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1EnumerationsEnumerationTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.enumerations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.enumerations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1EnumerationsEnumerationType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.enumerations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.enumerations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.enumerations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gw.api.v1.enumerations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1EnumerationsEnumerationTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.enumerations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.enumerations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1FormsKey(options?: Parameters<typeof client.gw.api.v1.forms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/forms', keyArgs] as const
}

export function useGetGwApiV1Forms<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.forms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.gw.api.v1.forms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.gw.api.v1.forms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1FormsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.gw.api.v1.forms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.forms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1Forms<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.forms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.gw.api.v1.forms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.gw.api.v1.forms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1FormsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.gw.api.v1.forms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.forms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1FormsRequiredFormsKey(
  options: Parameters<(typeof client.gw.api.v1.forms)['required-forms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/forms/required-forms', keyArgs] as const
}

export function useGetGwApiV1FormsRequiredForms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1.forms)['required-forms']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1.forms)['required-forms']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.gw.api.v1.forms)['required-forms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1FormsRequiredFormsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1.forms)['required-forms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.forms['required-forms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1FormsRequiredForms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1.forms)['required-forms']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1.forms)['required-forms']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.gw.api.v1.forms)['required-forms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1FormsRequiredFormsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1.forms)['required-forms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.forms['required-forms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1InstructionSetsInstructionSetIdKey(
  params: Parameters<(typeof client.gw.api.v1)['instruction-sets']>[0],
) {
  return ['gw', '/gw/api/v1/instruction-sets/{instructionSetId}', params] as const
}

export function useGetGwApiV1InstructionSetsInstructionSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['instruction-sets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gw.api.v1)['instruction-sets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['instruction-sets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.gw.api.v1)['instruction-sets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1InstructionSetsInstructionSetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['instruction-sets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.gw.api.v1['instruction-sets'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1InstructionSetsInstructionSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['instruction-sets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gw.api.v1)['instruction-sets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['instruction-sets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.gw.api.v1)['instruction-sets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1InstructionSetsInstructionSetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['instruction-sets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.gw.api.v1['instruction-sets'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1InstructionsInstructionIdKey(
  params: Parameters<typeof client.gw.api.v1.instructions>[0],
) {
  return ['gw', '/gw/api/v1/instructions/{instructionId}', params] as const
}

export function useGetGwApiV1InstructionsInstructionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.instructions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.instructions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.instructions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gw.api.v1.instructions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1InstructionsInstructionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.instructions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.instructions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1InstructionsInstructionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.instructions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.instructions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.instructions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gw.api.v1.instructions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1InstructionsInstructionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.instructions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.instructions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1ParticipatingBanksKey(
  options: Parameters<(typeof client.gw.api.v1)['participating-banks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/participating-banks', keyArgs] as const
}

export function useGetGwApiV1ParticipatingBanks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['participating-banks']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['participating-banks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.gw.api.v1)['participating-banks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1ParticipatingBanksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['participating-banks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1['participating-banks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1ParticipatingBanks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['participating-banks']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['participating-banks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.gw.api.v1)['participating-banks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1ParticipatingBanksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['participating-banks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1['participating-banks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1RequestsKey(
  options: Parameters<typeof client.gw.api.v1.requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/requests', keyArgs] as const
}

export function useGetGwApiV1Requests<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.requests.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.gw.api.v1.requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.gw.api.v1.requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1RequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.gw.api.v1.requests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1Requests<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.requests.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.gw.api.v1.requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.gw.api.v1.requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1RequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.gw.api.v1.requests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1RestrictionsAccountKey(
  options: Parameters<typeof client.gw.api.v1.restrictions.account.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/restrictions/account', keyArgs] as const
}

export function useGetGwApiV1RestrictionsAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.account.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.account.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.gw.api.v1.restrictions.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1RestrictionsAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.restrictions.account.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.restrictions.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1RestrictionsAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.account.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.account.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.gw.api.v1.restrictions.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1RestrictionsAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.restrictions.account.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.restrictions.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1RestrictionsIdsKey(
  options: Parameters<typeof client.gw.api.v1.restrictions.ids.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/restrictions/ids', keyArgs] as const
}

export function useGetGwApiV1RestrictionsIds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.ids.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.ids.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.gw.api.v1.restrictions.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1RestrictionsIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.restrictions.ids.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.restrictions.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1RestrictionsIds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.ids.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.ids.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.gw.api.v1.restrictions.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1RestrictionsIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.restrictions.ids.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.restrictions.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1RestrictionsListKey(
  options: Parameters<typeof client.gw.api.v1.restrictions.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/restrictions/list', keyArgs] as const
}

export function useGetGwApiV1RestrictionsList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.gw.api.v1.restrictions.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1RestrictionsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.restrictions.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.restrictions.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1RestrictionsList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.gw.api.v1.restrictions.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1RestrictionsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.restrictions.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.restrictions.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1RestrictionsListsIdsKey(
  options: Parameters<typeof client.gw.api.v1.restrictions.lists.ids.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/restrictions/lists/ids', keyArgs] as const
}

export function useGetGwApiV1RestrictionsListsIds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.lists.ids.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.lists.ids.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.gw.api.v1.restrictions.lists.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1RestrictionsListsIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.restrictions.lists.ids.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.restrictions.lists.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1RestrictionsListsIds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.lists.ids.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.lists.ids.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.gw.api.v1.restrictions.lists.ids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1RestrictionsListsIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.restrictions.lists.ids.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.restrictions.lists.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1RestrictionsRestrictionKey(
  options: Parameters<typeof client.gw.api.v1.restrictions.restriction.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/restrictions/restriction', keyArgs] as const
}

export function useGetGwApiV1RestrictionsRestriction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.restriction.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.restriction.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.gw.api.v1.restrictions.restriction.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1RestrictionsRestrictionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.restrictions.restriction.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.restrictions.restriction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1RestrictionsRestriction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.restriction.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.restriction.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.gw.api.v1.restrictions.restriction.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1RestrictionsRestrictionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.restrictions.restriction.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.restrictions.restriction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1RestrictionsRestrictionScopeKey(
  options: Parameters<(typeof client.gw.api.v1.restrictions)['restriction-scope']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/restrictions/restriction-scope', keyArgs] as const
}

export function useGetGwApiV1RestrictionsRestrictionScope<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1.restrictions)['restriction-scope']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1.restrictions)['restriction-scope']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.gw.api.v1.restrictions)['restriction-scope']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1RestrictionsRestrictionScopeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1.restrictions)['restriction-scope']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.gw.api.v1.restrictions['restriction-scope'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1RestrictionsRestrictionScope<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1.restrictions)['restriction-scope']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1.restrictions)['restriction-scope']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.gw.api.v1.restrictions)['restriction-scope']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1RestrictionsRestrictionScopeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1.restrictions)['restriction-scope']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.gw.api.v1.restrictions['restriction-scope'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1RestrictionsUserKey(
  options: Parameters<typeof client.gw.api.v1.restrictions.user.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/restrictions/user', keyArgs] as const
}

export function useGetGwApiV1RestrictionsUser<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.user.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.user.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.gw.api.v1.restrictions.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1RestrictionsUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.restrictions.user.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.restrictions.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1RestrictionsUser<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.user.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.user.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.gw.api.v1.restrictions.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1RestrictionsUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.restrictions.user.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.restrictions.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1StatementsAvailableKey(
  options: Parameters<typeof client.gw.api.v1.statements.available.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/statements/available', keyArgs] as const
}

export function useGetGwApiV1StatementsAvailable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.statements.available.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.statements.available.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.gw.api.v1.statements.available.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1StatementsAvailableKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.statements.available.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.statements.available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1StatementsAvailable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.statements.available.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.statements.available.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.gw.api.v1.statements.available.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1StatementsAvailableKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.gw.api.v1.statements.available.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.statements.available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1TaxDocumentsAvailableKey(
  options: Parameters<(typeof client.gw.api.v1)['tax-documents']['available']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/tax-documents/available', keyArgs] as const
}

export function useGetGwApiV1TaxDocumentsAvailable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['available']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['available']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.gw.api.v1)['tax-documents']['available']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1TaxDocumentsAvailableKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['available']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1['tax-documents'].available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1TaxDocumentsAvailable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['available']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['available']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.gw.api.v1)['tax-documents']['available']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1TaxDocumentsAvailableKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['available']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1['tax-documents'].available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1TaxVouchersActiveCountriesKey() {
  return ['gw', '/gw/api/v1/tax-vouchers/active-countries'] as const
}

export function useGetGwApiV1TaxVouchersActiveCountries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['active-countries']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['active-countries']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['active-countries']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1TaxVouchersActiveCountriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['active-countries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.gw.api.v1['tax-vouchers']['active-countries'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1TaxVouchersActiveCountries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['active-countries']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['active-countries']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['active-countries']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1TaxVouchersActiveCountriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['active-countries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.gw.api.v1['tax-vouchers']['active-countries'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1TaxVouchersDividendsKey(
  options: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['dividends']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/tax-vouchers/dividends', keyArgs] as const
}

export function useGetGwApiV1TaxVouchersDividends<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['dividends']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['dividends']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['dividends']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1TaxVouchersDividendsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['dividends']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1['tax-vouchers'].dividends.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1TaxVouchersDividends<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['dividends']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['dividends']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['dividends']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1TaxVouchersDividendsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['dividends']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1['tax-vouchers'].dividends.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1TaxVouchersYearsKey() {
  return ['gw', '/gw/api/v1/tax-vouchers/years'] as const
}

export function useGetGwApiV1TaxVouchersYears<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['years']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['years']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['years']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1TaxVouchersYearsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['years']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1['tax-vouchers'].years.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1TaxVouchersYears<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['years']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['years']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['years']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1TaxVouchersYearsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['years']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1['tax-vouchers'].years.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1TaxVouchersRequestIdDownloadKey(
  params: Parameters<(typeof client.gw.api.v1)['tax-vouchers']>[0],
) {
  return ['gw', '/gw/api/v1/tax-vouchers/{requestId}/download', params] as const
}

export function useGetGwApiV1TaxVouchersRequestIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gw.api.v1)['tax-vouchers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1TaxVouchersRequestIdDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.gw.api.v1['tax-vouchers'](params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1TaxVouchersRequestIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gw.api.v1)['tax-vouchers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1TaxVouchersRequestIdDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.gw.api.v1['tax-vouchers'](params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1TaxVouchersRequestIdStateKey(
  params: Parameters<(typeof client.gw.api.v1)['tax-vouchers']>[0],
) {
  return ['gw', '/gw/api/v1/tax-vouchers/{requestId}/state', params] as const
}

export function useGetGwApiV1TaxVouchersRequestIdState<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['state']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gw.api.v1)['tax-vouchers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['state']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['state']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1TaxVouchersRequestIdStateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['state']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.gw.api.v1['tax-vouchers'](params).state.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1TaxVouchersRequestIdState<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['state']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gw.api.v1)['tax-vouchers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['state']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['state']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1TaxVouchersRequestIdStateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['state']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.gw.api.v1['tax-vouchers'](params).state.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1TradeConfirmationsAvailableKey(
  options: Parameters<(typeof client.gw.api.v1)['trade-confirmations']['available']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/trade-confirmations/available', keyArgs] as const
}

export function useGetGwApiV1TradeConfirmationsAvailable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['available']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['available']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.gw.api.v1)['trade-confirmations']['available']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1TradeConfirmationsAvailableKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['available']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.gw.api.v1['trade-confirmations'].available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1TradeConfirmationsAvailable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['available']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['available']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.gw.api.v1)['trade-confirmations']['available']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1TradeConfirmationsAvailableKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['available']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.gw.api.v1['trade-confirmations'].available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGwApiV1ValidationsUsernamesUsernameKey(
  params: Parameters<typeof client.gw.api.v1.validations.usernames>[0],
) {
  return ['gw', '/gw/api/v1/validations/usernames/{username}', params] as const
}

export function useGetGwApiV1ValidationsUsernamesUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.validations.usernames>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.validations.usernames>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.validations.usernames>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gw.api.v1.validations.usernames>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1ValidationsUsernamesUsernameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.validations.usernames>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.validations
          .usernames(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGwApiV1ValidationsUsernamesUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.validations.usernames>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.validations.usernames>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.validations.usernames>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gw.api.v1.validations.usernames>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGwApiV1ValidationsUsernamesUsernameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.validations.usernames>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gw.api.v1.validations
          .usernames(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiAceswsAccountIdSignaturesAndOwnersKey(
  params: Parameters<typeof client.v1.api.acesws>[0],
) {
  return ['v1', '/v1/api/acesws/{accountId}/signatures-and-owners', params] as const
}

export function useGetV1ApiAceswsAccountIdSignaturesAndOwners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.acesws>['signatures-and-owners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.acesws>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.acesws>['signatures-and-owners']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.acesws>['signatures-and-owners']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiAceswsAccountIdSignaturesAndOwnersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.acesws>['signatures-and-owners']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api
          .acesws(params)
          ['signatures-and-owners'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiAceswsAccountIdSignaturesAndOwners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.acesws>['signatures-and-owners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.acesws>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.acesws>['signatures-and-owners']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.acesws>['signatures-and-owners']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiAceswsAccountIdSignaturesAndOwnersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.acesws>['signatures-and-owners']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api
          .acesws(params)
          ['signatures-and-owners'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiContractTradingScheduleKey(
  options: Parameters<(typeof client.v1.api.contract)['trading-schedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/contract/trading-schedule', keyArgs] as const
}

export function useGetV1ApiContractTradingSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.contract)['trading-schedule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.contract)['trading-schedule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.api.contract)['trading-schedule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiContractTradingScheduleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.api.contract)['trading-schedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.contract['trading-schedule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiContractTradingSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.contract)['trading-schedule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.contract)['trading-schedule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.api.contract)['trading-schedule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiContractTradingScheduleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.api.contract)['trading-schedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.contract['trading-schedule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiForecastCategoryTreeKey() {
  return ['v1', '/v1/api/forecast/category/tree'] as const
}

export function useGetV1ApiForecastCategoryTree<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.category.tree.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.forecast.category.tree.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.forecast.category.tree.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiForecastCategoryTreeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.forecast.category.tree.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.forecast.category.tree.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiForecastCategoryTree<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.category.tree.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.forecast.category.tree.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.forecast.category.tree.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiForecastCategoryTreeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.forecast.category.tree.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.forecast.category.tree.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiForecastContractDetailsKey(
  options: Parameters<typeof client.v1.api.forecast.contract.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/forecast/contract/details', keyArgs] as const
}

export function useGetV1ApiForecastContractDetails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.details.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.forecast.contract.details.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.forecast.contract.details.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiForecastContractDetailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.forecast.contract.details.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.forecast.contract.details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiForecastContractDetails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.details.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.forecast.contract.details.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.forecast.contract.details.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiForecastContractDetailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.forecast.contract.details.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.forecast.contract.details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiForecastContractMarketKey(
  options: Parameters<typeof client.v1.api.forecast.contract.market.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/forecast/contract/market', keyArgs] as const
}

export function useGetV1ApiForecastContractMarket<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.market.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.forecast.contract.market.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.forecast.contract.market.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiForecastContractMarketKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.forecast.contract.market.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.forecast.contract.market.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiForecastContractMarket<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.market.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.forecast.contract.market.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.forecast.contract.market.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiForecastContractMarketKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.forecast.contract.market.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.forecast.contract.market.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiForecastContractRulesKey(
  options: Parameters<typeof client.v1.api.forecast.contract.rules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/forecast/contract/rules', keyArgs] as const
}

export function useGetV1ApiForecastContractRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.rules.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.forecast.contract.rules.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.forecast.contract.rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiForecastContractRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.forecast.contract.rules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.forecast.contract.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiForecastContractRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.rules.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.forecast.contract.rules.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.forecast.contract.rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiForecastContractRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.forecast.contract.rules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.forecast.contract.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiForecastContractSchedulesKey(
  options: Parameters<typeof client.v1.api.forecast.contract.schedules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/forecast/contract/schedules', keyArgs] as const
}

export function useGetV1ApiForecastContractSchedules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.schedules.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.forecast.contract.schedules.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.forecast.contract.schedules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiForecastContractSchedulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.forecast.contract.schedules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.forecast.contract.schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiForecastContractSchedules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.schedules.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.forecast.contract.schedules.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.forecast.contract.schedules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiForecastContractSchedulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.forecast.contract.schedules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.forecast.contract.schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiFyiDeliveryoptionsKey() {
  return ['v1', '/v1/api/fyi/deliveryoptions'] as const
}

export function useGetV1ApiFyiDeliveryoptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.fyi.deliveryoptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiFyiDeliveryoptionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.fyi.deliveryoptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiFyiDeliveryoptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.fyi.deliveryoptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiFyiDeliveryoptionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.fyi.deliveryoptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiFyiDisclaimerTypecodeKey(
  params: Parameters<typeof client.v1.api.fyi.disclaimer>[0],
) {
  return ['v1', '/v1/api/fyi/disclaimer/{typecode}', params] as const
}

export function useGetV1ApiFyiDisclaimerTypecode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.fyi.disclaimer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.fyi.disclaimer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiFyiDisclaimerTypecodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.fyi.disclaimer(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiFyiDisclaimerTypecode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.fyi.disclaimer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.fyi.disclaimer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiFyiDisclaimerTypecodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.fyi.disclaimer(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ApiFyiDisclaimerTypecodeKey() {
  return ['v1', '/v1/api/fyi/disclaimer/{typecode}', 'PUT'] as const
}

export function usePutV1ApiFyiDisclaimerTypecode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.fyi.disclaimer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.api.fyi.disclaimer>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.api.fyi.disclaimer>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ApiFyiDisclaimerTypecodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.api.fyi.disclaimer>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.api.fyi.disclaimer>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.api.fyi.disclaimer>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.api.fyi.disclaimer>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fyi
          .disclaimer(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ApiFyiNotificationsKey(
  options: Parameters<typeof client.v1.api.fyi.notifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/fyi/notifications', keyArgs] as const
}

export function useGetV1ApiFyiNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fyi.notifications.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.fyi.notifications.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.fyi.notifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiFyiNotificationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.fyi.notifications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.fyi.notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiFyiNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fyi.notifications.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.fyi.notifications.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.fyi.notifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiFyiNotificationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.fyi.notifications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.fyi.notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiFyiSettingsKey() {
  return ['v1', '/v1/api/fyi/settings'] as const
}

export function useGetV1ApiFyiSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fyi.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.fyi.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.fyi.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1ApiFyiSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.api.fyi.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.fyi.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiFyiSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fyi.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.fyi.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.fyi.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1ApiFyiSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.api.fyi.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.fyi.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiFyiUnreadnumberKey() {
  return ['v1', '/v1/api/fyi/unreadnumber'] as const
}

export function useGetV1ApiFyiUnreadnumber<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fyi.unreadnumber.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.fyi.unreadnumber.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.fyi.unreadnumber.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiFyiUnreadnumberKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.fyi.unreadnumber.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.fyi.unreadnumber.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiFyiUnreadnumber<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fyi.unreadnumber.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.fyi.unreadnumber.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.fyi.unreadnumber.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiFyiUnreadnumberKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.fyi.unreadnumber.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.fyi.unreadnumber.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverAccountAlertAlertIdKey(
  params: Parameters<typeof client.v1.api.iserver.account.alert>[0],
  options: Parameters<ReturnType<typeof client.v1.api.iserver.account.alert>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/account/alert/{alertId}', params, keyArgs] as const
}

export function useGetV1ApiIserverAccountAlertAlertId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.alert>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account.alert>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.alert>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.api.iserver.account.alert>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAlertAlertIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.alert>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.account.alert(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverAccountAlertAlertId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.alert>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account.alert>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.alert>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.api.iserver.account.alert>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAlertAlertIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.alert>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.account.alert(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverAccountAllocationAccountsKey() {
  return ['v1', '/v1/api/iserver/account/allocation/accounts'] as const
}

export function useGetV1ApiIserverAccountAllocationAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.accounts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.accounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.account.allocation.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAllocationAccountsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.api.iserver.account.allocation.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverAccountAllocationAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.accounts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.accounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.account.allocation.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAllocationAccountsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.api.iserver.account.allocation.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverAccountAllocationModelsKey() {
  return ['v1', '/v1/api/iserver/account/allocation/models'] as const
}

export function useGetV1ApiIserverAccountAllocationModels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.models.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.models.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.account.allocation.models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAllocationModelsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.models.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.api.iserver.account.allocation.models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverAccountAllocationModels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.models.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.models.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.account.allocation.models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAllocationModelsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.models.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.api.iserver.account.allocation.models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverAccountMtaKey() {
  return ['v1', '/v1/api/iserver/account/mta'] as const
}

export function useGetV1ApiIserverAccountMta<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.mta.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.mta.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.account.mta.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountMtaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.mta.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.account.mta.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverAccountMta<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.mta.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.mta.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.account.mta.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountMtaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.mta.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.account.mta.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverAccountOrderStatusOrderIdKey(
  params: Parameters<typeof client.v1.api.iserver.account.order.status>[0],
) {
  return ['v1', '/v1/api/iserver/account/order/status/{orderId}', params] as const
}

export function useGetV1ApiIserverAccountOrderStatusOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account.order.status>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account.order.status>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.order.status>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.iserver.account.order.status>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountOrderStatusOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.order.status>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.account.order
          .status(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverAccountOrderStatusOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account.order.status>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account.order.status>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.order.status>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.iserver.account.order.status>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountOrderStatusOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.order.status>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.account.order
          .status(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverAccountOrdersKey(
  options?: Parameters<typeof client.v1.api.iserver.account.orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/account/orders', keyArgs] as const
}

export function useGetV1ApiIserverAccountOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.orders.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.orders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.account.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.orders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.account.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverAccountOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.orders.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.orders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.account.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.orders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.account.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverAccountPnlPartitionedKey() {
  return ['v1', '/v1/api/iserver/account/pnl/partitioned'] as const
}

export function useGetV1ApiIserverAccountPnlPartitioned<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.pnl.partitioned.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.pnl.partitioned.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.account.pnl.partitioned.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountPnlPartitionedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.pnl.partitioned.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.api.iserver.account.pnl.partitioned.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverAccountPnlPartitioned<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.pnl.partitioned.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.pnl.partitioned.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.account.pnl.partitioned.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountPnlPartitionedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.pnl.partitioned.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.api.iserver.account.pnl.partitioned.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverAccountSearchSearchPatternKey(
  params: Parameters<typeof client.v1.api.iserver.account.search>[0],
) {
  return ['v1', '/v1/api/iserver/account/search/{searchPattern}', params] as const
}

export function useGetV1ApiIserverAccountSearchSearchPattern<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.iserver.account.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountSearchSearchPatternKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.account
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverAccountSearchSearchPattern<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.iserver.account.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountSearchSearchPatternKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.account
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverAccountTradesKey(
  options?: Parameters<typeof client.v1.api.iserver.account.trades.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/account/trades', keyArgs] as const
}

export function useGetV1ApiIserverAccountTrades<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.trades.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.trades.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.account.trades.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountTradesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.trades.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.account.trades.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverAccountTrades<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.trades.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.trades.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.account.trades.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountTradesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.account.trades.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.account.trades.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverAccountAccountIdAlertsKey(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
) {
  return ['v1', '/v1/api/iserver/account/{accountId}/alerts', params] as const
}

export function useGetV1ApiIserverAccountAccountIdAlerts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.iserver.account>['alerts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAccountIdAlertsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverAccountAccountIdAlerts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.iserver.account>['alerts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAccountIdAlertsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverAccountAccountIdSummaryKey(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
) {
  return ['v1', '/v1/api/iserver/account/{accountId}/summary', params] as const
}

export function useGetV1ApiIserverAccountAccountIdSummary<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.iserver.account>['summary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAccountIdSummaryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverAccountAccountIdSummary<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.iserver.account>['summary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAccountIdSummaryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverAccountAccountIdSummaryAvailableFundsKey(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
) {
  return ['v1', '/v1/api/iserver/account/{accountId}/summary/available_funds', params] as const
}

export function useGetV1ApiIserverAccountAccountIdSummaryAvailableFunds<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.api.iserver.account>['summary']['available_funds']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.api.iserver.account>['summary']['available_funds']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.api.iserver.account>['summary']['available_funds']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAccountIdSummaryAvailableFundsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.api.iserver.account>['summary']['available_funds']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .summary.available_funds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverAccountAccountIdSummaryAvailableFunds<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.api.iserver.account>['summary']['available_funds']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.api.iserver.account>['summary']['available_funds']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.api.iserver.account>['summary']['available_funds']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAccountIdSummaryAvailableFundsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.api.iserver.account>['summary']['available_funds']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .summary.available_funds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverAccountAccountIdSummaryBalancesKey(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
) {
  return ['v1', '/v1/api/iserver/account/{accountId}/summary/balances', params] as const
}

export function useGetV1ApiIserverAccountAccountIdSummaryBalances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['balances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['balances']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.api.iserver.account>['summary']['balances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAccountIdSummaryBalancesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['balances']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .summary.balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverAccountAccountIdSummaryBalances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['balances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['balances']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.api.iserver.account>['summary']['balances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAccountIdSummaryBalancesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['balances']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .summary.balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverAccountAccountIdSummaryMarginsKey(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
) {
  return ['v1', '/v1/api/iserver/account/{accountId}/summary/margins', params] as const
}

export function useGetV1ApiIserverAccountAccountIdSummaryMargins<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['margins']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['margins']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.api.iserver.account>['summary']['margins']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAccountIdSummaryMarginsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['margins']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .summary.margins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverAccountAccountIdSummaryMargins<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['margins']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['margins']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.api.iserver.account>['summary']['margins']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAccountIdSummaryMarginsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['margins']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .summary.margins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverAccountAccountIdSummaryMarketValueKey(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
) {
  return ['v1', '/v1/api/iserver/account/{accountId}/summary/market_value', params] as const
}

export function useGetV1ApiIserverAccountAccountIdSummaryMarketValue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['market_value']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.api.iserver.account>['summary']['market_value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.api.iserver.account>['summary']['market_value']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAccountIdSummaryMarketValueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.api.iserver.account>['summary']['market_value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .summary.market_value.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverAccountAccountIdSummaryMarketValue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['market_value']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.api.iserver.account>['summary']['market_value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.api.iserver.account>['summary']['market_value']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountAccountIdSummaryMarketValueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.api.iserver.account>['summary']['market_value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .summary.market_value.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverAccountsKey() {
  return ['v1', '/v1/api/iserver/accounts'] as const
}

export function useGetV1ApiIserverAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.iserver.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.accounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.iserver.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.accounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverAccountsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverContractConidAlgosKey(
  params: Parameters<typeof client.v1.api.iserver.contract>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.iserver.contract>['algos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/contract/{conid}/algos', params, keyArgs] as const
}

export function useGetV1ApiIserverContractConidAlgos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['algos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.contract>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['algos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.iserver.contract>['algos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverContractConidAlgosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['algos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver
          .contract(params)
          .algos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverContractConidAlgos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['algos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.contract>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['algos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.iserver.contract>['algos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverContractConidAlgosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['algos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver
          .contract(params)
          .algos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverContractConidInfoKey(
  params: Parameters<typeof client.v1.api.iserver.contract>[0],
) {
  return ['v1', '/v1/api/iserver/contract/{conid}/info', params] as const
}

export function useGetV1ApiIserverContractConidInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.contract>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.iserver.contract>['info']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverContractConidInfoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.contract(params).info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverContractConidInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.contract>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.iserver.contract>['info']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverContractConidInfoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.contract(params).info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverContractConidInfoAndRulesKey(
  params: Parameters<typeof client.v1.api.iserver.contract>[0],
) {
  return ['v1', '/v1/api/iserver/contract/{conid}/info-and-rules', params] as const
}

export function useGetV1ApiIserverContractConidInfoAndRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info-and-rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.contract>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info-and-rules']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.api.iserver.contract>['info-and-rules']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverContractConidInfoAndRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info-and-rules']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver
          .contract(params)
          ['info-and-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverContractConidInfoAndRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info-and-rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.contract>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info-and-rules']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.api.iserver.contract>['info-and-rules']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverContractConidInfoAndRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info-and-rules']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver
          .contract(params)
          ['info-and-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverCurrencyPairsKey(
  options: Parameters<typeof client.v1.api.iserver.currency.pairs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/currency/pairs', keyArgs] as const
}

export function useGetV1ApiIserverCurrencyPairs<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.currency.pairs.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.currency.pairs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.iserver.currency.pairs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverCurrencyPairsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.currency.pairs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.currency.pairs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverCurrencyPairs<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.currency.pairs.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.currency.pairs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.iserver.currency.pairs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverCurrencyPairsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.currency.pairs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.currency.pairs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverExchangerateKey(
  options: Parameters<typeof client.v1.api.iserver.exchangerate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/exchangerate', keyArgs] as const
}

export function useGetV1ApiIserverExchangerate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.exchangerate.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.exchangerate.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.iserver.exchangerate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverExchangerateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.exchangerate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.exchangerate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverExchangerate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.exchangerate.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.exchangerate.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.iserver.exchangerate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverExchangerateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.exchangerate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.exchangerate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverMarketdataHistoryKey(
  options: Parameters<typeof client.v1.api.iserver.marketdata.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/marketdata/history', keyArgs] as const
}

export function useGetV1ApiIserverMarketdataHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.iserver.marketdata.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverMarketdataHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.marketdata.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverMarketdataHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.iserver.marketdata.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverMarketdataHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.marketdata.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverMarketdataSnapshotKey(
  options: Parameters<typeof client.v1.api.iserver.marketdata.snapshot.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/marketdata/snapshot', keyArgs] as const
}

export function useGetV1ApiIserverMarketdataSnapshot<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.snapshot.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.snapshot.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.iserver.marketdata.snapshot.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverMarketdataSnapshotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.snapshot.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.marketdata.snapshot.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverMarketdataSnapshot<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.snapshot.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.snapshot.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.iserver.marketdata.snapshot.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverMarketdataSnapshotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.snapshot.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.marketdata.snapshot.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverMarketdataUnsubscribeallKey() {
  return ['v1', '/v1/api/iserver/marketdata/unsubscribeall'] as const
}

export function useGetV1ApiIserverMarketdataUnsubscribeall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribeall.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribeall.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.marketdata.unsubscribeall.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverMarketdataUnsubscribeallKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribeall.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.api.iserver.marketdata.unsubscribeall.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverMarketdataUnsubscribeall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribeall.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribeall.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.marketdata.unsubscribeall.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverMarketdataUnsubscribeallKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribeall.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.api.iserver.marketdata.unsubscribeall.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverScannerParamsKey() {
  return ['v1', '/v1/api/iserver/scanner/params'] as const
}

export function useGetV1ApiIserverScannerParams<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.scanner.params.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.scanner.params.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.scanner.params.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverScannerParamsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.scanner.params.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.scanner.params.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverScannerParams<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.scanner.params.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.scanner.params.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.scanner.params.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverScannerParamsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.scanner.params.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.scanner.params.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverSecdefBondFiltersKey(
  options: Parameters<(typeof client.v1.api.iserver.secdef)['bond-filters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/secdef/bond-filters', keyArgs] as const
}

export function useGetV1ApiIserverSecdefBondFilters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.iserver.secdef)['bond-filters']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.iserver.secdef)['bond-filters']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.api.iserver.secdef)['bond-filters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverSecdefBondFiltersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.api.iserver.secdef)['bond-filters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.api.iserver.secdef['bond-filters'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverSecdefBondFilters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.iserver.secdef)['bond-filters']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.iserver.secdef)['bond-filters']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.api.iserver.secdef)['bond-filters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverSecdefBondFiltersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.api.iserver.secdef)['bond-filters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.api.iserver.secdef['bond-filters'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverSecdefInfoKey(
  options?: Parameters<typeof client.v1.api.iserver.secdef.info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/secdef/info', keyArgs] as const
}

export function useGetV1ApiIserverSecdefInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.secdef.info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.secdef.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverSecdefInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.secdef.info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.secdef.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverSecdefInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.secdef.info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.secdef.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverSecdefInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.secdef.info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.secdef.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverSecdefStrikesKey(
  options: Parameters<typeof client.v1.api.iserver.secdef.strikes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/secdef/strikes', keyArgs] as const
}

export function useGetV1ApiIserverSecdefStrikes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.strikes.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.secdef.strikes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.iserver.secdef.strikes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverSecdefStrikesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.secdef.strikes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.secdef.strikes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverSecdefStrikes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.strikes.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.secdef.strikes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.iserver.secdef.strikes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverSecdefStrikesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.secdef.strikes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.secdef.strikes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiIserverWatchlistsKey(
  options?: Parameters<typeof client.v1.api.iserver.watchlists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/watchlists', keyArgs] as const
}

export function useGetV1ApiIserverWatchlists<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.iserver.watchlists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.watchlists.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.watchlists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverWatchlistsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.watchlists.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.watchlists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiIserverWatchlists<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.iserver.watchlists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.watchlists.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.iserver.watchlists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiIserverWatchlistsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.iserver.watchlists.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.iserver.watchlists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiPortfolioAccountsKey() {
  return ['v1', '/v1/api/portfolio/accounts'] as const
}

export function useGetV1ApiPortfolioAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.portfolio.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.portfolio.accounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.portfolio.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioAccountsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.portfolio.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.portfolio.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiPortfolioAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.portfolio.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.portfolio.accounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.portfolio.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioAccountsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.portfolio.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.portfolio.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiPortfolioPositionsConidKey(
  params: Parameters<typeof client.v1.api.portfolio.positions>[0],
) {
  return ['v1', '/v1/api/portfolio/positions/{conid}', params] as const
}

export function useGetV1ApiPortfolioPositionsConid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio.positions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio.positions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio.positions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio.positions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioPositionsConidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio.positions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.portfolio.positions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiPortfolioPositionsConid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio.positions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio.positions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio.positions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio.positions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioPositionsConidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio.positions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.portfolio.positions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiPortfolioSubaccountsKey() {
  return ['v1', '/v1/api/portfolio/subaccounts'] as const
}

export function useGetV1ApiPortfolioSubaccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.portfolio.subaccounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioSubaccountsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.portfolio.subaccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiPortfolioSubaccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.portfolio.subaccounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioSubaccountsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.portfolio.subaccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiPortfolioSubaccounts2Key(
  options?: Parameters<typeof client.v1.api.portfolio.subaccounts2.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/portfolio/subaccounts2', keyArgs] as const
}

export function useGetV1ApiPortfolioSubaccounts2<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts2.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts2.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.portfolio.subaccounts2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioSubaccounts2Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts2.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.portfolio.subaccounts2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiPortfolioSubaccounts2<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts2.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts2.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.portfolio.subaccounts2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioSubaccounts2Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts2.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.portfolio.subaccounts2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiPortfolioAccountIdAllocationKey(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['allocation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/portfolio/{accountId}/allocation', params, keyArgs] as const
}

export function useGetV1ApiPortfolioAccountIdAllocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['allocation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['allocation']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['allocation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioAccountIdAllocationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['allocation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.portfolio(params).allocation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiPortfolioAccountIdAllocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['allocation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['allocation']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['allocation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioAccountIdAllocationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['allocation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.portfolio(params).allocation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiPortfolioAccountIdComboPositionsKey(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['combo']['positions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/portfolio/{accountId}/combo/positions', params, keyArgs] as const
}

export function useGetV1ApiPortfolioAccountIdComboPositions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.portfolio>['combo']['positions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.portfolio>['combo']['positions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['combo']['positions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioAccountIdComboPositionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.portfolio>['combo']['positions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api
          .portfolio(params)
          .combo.positions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiPortfolioAccountIdComboPositions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.portfolio>['combo']['positions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.portfolio>['combo']['positions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['combo']['positions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioAccountIdComboPositionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.api.portfolio>['combo']['positions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api
          .portfolio(params)
          .combo.positions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiPortfolioAccountIdLedgerKey(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['ledger']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/portfolio/{accountId}/ledger', params, keyArgs] as const
}

export function useGetV1ApiPortfolioAccountIdLedger<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['ledger']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['ledger']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['ledger']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioAccountIdLedgerKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['ledger']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.portfolio(params).ledger.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiPortfolioAccountIdLedger<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['ledger']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['ledger']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['ledger']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioAccountIdLedgerKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['ledger']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.portfolio(params).ledger.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiPortfolioAccountIdMetaKey(
  params: Parameters<typeof client.v1.api.portfolio>[0],
) {
  return ['v1', '/v1/api/portfolio/{accountId}/meta', params] as const
}

export function useGetV1ApiPortfolioAccountIdMeta<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['meta']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['meta']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioAccountIdMetaKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['meta']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.portfolio(params).meta.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiPortfolioAccountIdMeta<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['meta']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['meta']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioAccountIdMetaKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['meta']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.portfolio(params).meta.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiPortfolioAccountIdPositionConidKey(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  params2: Parameters<ReturnType<typeof client.v1.api.portfolio>['position']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.api.portfolio>['position']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/portfolio/{accountId}/position/{conid}', params, params2, keyArgs] as const
}

export function useGetV1ApiPortfolioAccountIdPositionConid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['position']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  params2: Parameters<ReturnType<typeof client.v1.api.portfolio>['position']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['position']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.api.portfolio>['position']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioAccountIdPositionConidKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['position']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api
          .portfolio(params)
          .position(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiPortfolioAccountIdPositionConid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['position']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  params2: Parameters<ReturnType<typeof client.v1.api.portfolio>['position']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['position']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.api.portfolio>['position']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioAccountIdPositionConidKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['position']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api
          .portfolio(params)
          .position(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiPortfolioAccountIdPositionsPageIdKey(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  params2: Parameters<ReturnType<typeof client.v1.api.portfolio>['positions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/api/portfolio/{accountId}/positions/{pageId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1ApiPortfolioAccountIdPositionsPageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  params2: Parameters<ReturnType<typeof client.v1.api.portfolio>['positions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioAccountIdPositionsPageIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api
          .portfolio(params)
          .positions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiPortfolioAccountIdPositionsPageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  params2: Parameters<ReturnType<typeof client.v1.api.portfolio>['positions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioAccountIdPositionsPageIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api
          .portfolio(params)
          .positions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiPortfolioAccountIdSummaryKey(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/portfolio/{accountId}/summary', params, keyArgs] as const
}

export function useGetV1ApiPortfolioAccountIdSummary<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['summary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioAccountIdSummaryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.portfolio(params).summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiPortfolioAccountIdSummary<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['summary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolioAccountIdSummaryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['summary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.portfolio(params).summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiPortfolio2AccountIdPositionsKey(
  params: Parameters<typeof client.v1.api.portfolio2>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.portfolio2>['positions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/portfolio2/{accountId}/positions', params, keyArgs] as const
}

export function useGetV1ApiPortfolio2AccountIdPositions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio2>['positions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio2>['positions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio2>['positions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolio2AccountIdPositionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio2>['positions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.portfolio2(params).positions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiPortfolio2AccountIdPositions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio2>['positions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio2>['positions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio2>['positions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiPortfolio2AccountIdPositionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio2>['positions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.portfolio2(params).positions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiSsoValidateKey() {
  return ['v1', '/v1/api/sso/validate'] as const
}

export function useGetV1ApiSsoValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.sso.validate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.sso.validate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.sso.validate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1ApiSsoValidateKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.api.sso.validate.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.sso.validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiSsoValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.sso.validate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.sso.validate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.api.sso.validate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1ApiSsoValidateKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.api.sso.validate.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.sso.validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiTrsrvAllConidsKey(
  options: Parameters<(typeof client.v1.api.trsrv)['all-conids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/trsrv/all-conids', keyArgs] as const
}

export function useGetV1ApiTrsrvAllConids<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.trsrv)['all-conids']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.trsrv)['all-conids']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.api.trsrv)['all-conids']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiTrsrvAllConidsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.api.trsrv)['all-conids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.trsrv['all-conids'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiTrsrvAllConids<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.trsrv)['all-conids']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.trsrv)['all-conids']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.api.trsrv)['all-conids']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiTrsrvAllConidsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.api.trsrv)['all-conids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.trsrv['all-conids'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiTrsrvFuturesKey(
  options: Parameters<typeof client.v1.api.trsrv.futures.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/trsrv/futures', keyArgs] as const
}

export function useGetV1ApiTrsrvFutures<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.trsrv.futures.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.trsrv.futures.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.trsrv.futures.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiTrsrvFuturesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.api.trsrv.futures.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.trsrv.futures.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiTrsrvFutures<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.trsrv.futures.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.trsrv.futures.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.trsrv.futures.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiTrsrvFuturesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.api.trsrv.futures.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.trsrv.futures.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiTrsrvSecdefKey(
  options: Parameters<typeof client.v1.api.trsrv.secdef.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/trsrv/secdef', keyArgs] as const
}

export function useGetV1ApiTrsrvSecdef<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.trsrv.secdef.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiTrsrvSecdefKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.trsrv.secdef.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiTrsrvSecdef<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.trsrv.secdef.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiTrsrvSecdefKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.trsrv.secdef.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiTrsrvSecdefScheduleKey(
  options: Parameters<typeof client.v1.api.trsrv.secdef.schedule.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/trsrv/secdef/schedule', keyArgs] as const
}

export function useGetV1ApiTrsrvSecdefSchedule<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.schedule.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.schedule.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.trsrv.secdef.schedule.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiTrsrvSecdefScheduleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.schedule.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.trsrv.secdef.schedule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiTrsrvSecdefSchedule<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.schedule.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.schedule.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.trsrv.secdef.schedule.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiTrsrvSecdefScheduleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.schedule.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.trsrv.secdef.schedule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiTrsrvStocksKey(
  options: Parameters<typeof client.v1.api.trsrv.stocks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/trsrv/stocks', keyArgs] as const
}

export function useGetV1ApiTrsrvStocks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.trsrv.stocks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.trsrv.stocks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.trsrv.stocks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiTrsrvStocksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.api.trsrv.stocks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.trsrv.stocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiTrsrvStocks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.trsrv.stocks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.trsrv.stocks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.trsrv.stocks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiTrsrvStocksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.api.trsrv.stocks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.trsrv.stocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApiWsKey(options: Parameters<typeof client.v1.api.ws.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/ws', keyArgs] as const
}

export function useGetV1ApiWs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.ws.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.ws.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.ws.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiWsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.api.ws.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.ws.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApiWs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.ws.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api.ws.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.api.ws.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApiWsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.api.ws.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.api.ws.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ApiFyiDeliveryoptionsEmailKey() {
  return ['v1', '/v1/api/fyi/deliveryoptions/email', 'PUT'] as const
}

export function usePutV1ApiFyiDeliveryoptionsEmail<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.email.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.email.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.api.fyi.deliveryoptions.email.put>[0]
      options: Parameters<typeof client.v1.api.fyi.deliveryoptions.email.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ApiFyiDeliveryoptionsEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.email.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.api.fyi.deliveryoptions.email.put>[0]
        options: Parameters<typeof client.v1.api.fyi.deliveryoptions.email.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.api.fyi.deliveryoptions.email.put>[0]
            options: Parameters<typeof client.v1.api.fyi.deliveryoptions.email.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fyi.deliveryoptions.email.put(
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

export function getPutV1ApiFyiNotificationsNotificationIdKey() {
  return ['v1', '/v1/api/fyi/notifications/{notificationId}', 'PUT'] as const
}

export function usePutV1ApiFyiNotificationsNotificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.notifications>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.fyi.notifications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.notifications>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.api.fyi.notifications>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.api.fyi.notifications>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ApiFyiNotificationsNotificationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.notifications>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.api.fyi.notifications>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.api.fyi.notifications>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.api.fyi.notifications>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.api.fyi.notifications>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fyi
          .notifications(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ApiFyiDeliveryoptionsDeviceIdKey() {
  return ['v1', '/v1/api/fyi/deliveryoptions/{deviceId}', 'DELETE'] as const
}

export function useDeleteV1ApiFyiDeliveryoptionsDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.deliveryoptions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.fyi.deliveryoptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.deliveryoptions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.api.fyi.deliveryoptions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.api.fyi.deliveryoptions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ApiFyiDeliveryoptionsDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.deliveryoptions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.api.fyi.deliveryoptions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.api.fyi.deliveryoptions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.api.fyi.deliveryoptions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.api.fyi.deliveryoptions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.fyi
          .deliveryoptions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ApiIserverAccountAccountIdAlertAlertIdKey() {
  return ['v1', '/v1/api/iserver/account/{accountId}/alert/{alertId}', 'DELETE'] as const
}

export function useDeleteV1ApiIserverAccountAccountIdAlertAlertId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  params2: Parameters<ReturnType<typeof client.v1.api.iserver.account>['alert']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ApiIserverAccountAccountIdAlertAlertIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api.iserver
          .account(params)
          .alert(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
