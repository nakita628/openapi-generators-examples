import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getGwApiV1AccountsQueryKey(
  options?: Parameters<typeof client.gw.api.v1.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/accounts', keyArgs] as const
}

export function getGwApiV1AccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.gw.api.v1.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gw.api.v1.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1AccountsQueryKey>
  >({
    queryKey: getGwApiV1AccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1Accounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.accounts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1AccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gw.api.v1.accounts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGwApiV1AccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGwApiV1AccountsMutationKey() {
  return ['gw', '/gw/api/v1/accounts', 'POST'] as const
}

export function getPostGwApiV1AccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.gw.api.v1.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.gw.api.v1.accounts.post>[0]
      options?: Parameters<typeof client.gw.api.v1.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1AccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.accounts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.gw.api.v1.accounts.post>[0]
            options?: Parameters<typeof client.gw.api.v1.accounts.post>[1]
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
    const mutationDefaults = getPostGwApiV1AccountsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchGwApiV1AccountsMutationKey() {
  return ['gw', '/gw/api/v1/accounts', 'PATCH'] as const
}

export function getPatchGwApiV1AccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.accounts.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.gw.api.v1.accounts.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.gw.api.v1.accounts.patch>[0]
      options?: Parameters<typeof client.gw.api.v1.accounts.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGwApiV1AccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1.accounts.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchGwApiV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.accounts.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.accounts.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.gw.api.v1.accounts.patch>[0]
            options?: Parameters<typeof client.gw.api.v1.accounts.patch>[1]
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
    const mutationDefaults = getPatchGwApiV1AccountsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1AccountsDocumentsMutationKey() {
  return ['gw', '/gw/api/v1/accounts/documents', 'POST'] as const
}

export function getPostGwApiV1AccountsDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.accounts.documents.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.accounts.documents.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.gw.api.v1.accounts.documents.post>[0]
      options?: Parameters<typeof client.gw.api.v1.accounts.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1AccountsDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1.accounts.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1AccountsDocuments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.accounts.documents.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.accounts.documents.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.gw.api.v1.accounts.documents.post>[0]
            options?: Parameters<typeof client.gw.api.v1.accounts.documents.post>[1]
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
    const mutationDefaults = getPostGwApiV1AccountsDocumentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGwApiV1AccountsAccountIdTasksQueryKey(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/accounts/{accountId}/tasks', params, keyArgs] as const
}

export function getGwApiV1AccountsAccountIdTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1AccountsAccountIdTasksQueryKey>
  >({
    queryKey: getGwApiV1AccountsAccountIdTasksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1
        .accounts(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1AccountsAccountIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1AccountsAccountIdTasksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGwApiV1AccountsAccountIdTasksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostGwApiV1AccountsAccountIdTasksMutationKey() {
  return ['gw', '/gw/api/v1/accounts/{accountId}/tasks', 'POST'] as const
}

export function getPostGwApiV1AccountsAccountIdTasksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.gw.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1AccountsAccountIdTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1.accounts(params).tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1AccountsAccountIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['post']>[1]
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
    const mutationDefaults = getPostGwApiV1AccountsAccountIdTasksMutationOptions<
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

export function getPatchGwApiV1AccountsAccountIdTasksMutationKey() {
  return ['gw', '/gw/api/v1/accounts/{accountId}/tasks', 'PATCH'] as const
}

export function getPatchGwApiV1AccountsAccountIdTasksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.gw.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGwApiV1AccountsAccountIdTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1.accounts(params).tasks.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchGwApiV1AccountsAccountIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['tasks']['patch']>[1]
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
    const mutationDefaults = getPatchGwApiV1AccountsAccountIdTasksMutationOptions<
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

export function getPostGwApiV1BalancesQueryMutationKey() {
  return ['gw', '/gw/api/v1/balances/query', 'POST'] as const
}

export function getPostGwApiV1BalancesQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.balances.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.balances.query.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.gw.api.v1.balances.query.post>[0]
      options?: Parameters<typeof client.gw.api.v1.balances.query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1BalancesQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1.balances.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1BalancesQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.balances.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.balances.query.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.gw.api.v1.balances.query.post>[0]
            options?: Parameters<typeof client.gw.api.v1.balances.query.post>[1]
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
    const mutationDefaults = getPostGwApiV1BalancesQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1BankInstructionsMutationKey() {
  return ['gw', '/gw/api/v1/bank-instructions', 'POST'] as const
}

export function getPostGwApiV1BankInstructionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1)['bank-instructions']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['bank-instructions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1BankInstructionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1['bank-instructions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1BankInstructions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v1)['bank-instructions']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1)['bank-instructions']['post']>[1]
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
    const mutationDefaults = getPostGwApiV1BankInstructionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1BankInstructionsQueryMutationKey() {
  return ['gw', '/gw/api/v1/bank-instructions/query', 'POST'] as const
}

export function getPostGwApiV1BankInstructionsQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions']['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions']['query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1)['bank-instructions']['query']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['bank-instructions']['query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1BankInstructionsQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1['bank-instructions'].query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1BankInstructionsQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions']['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions']['query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v1)['bank-instructions']['query']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1)['bank-instructions']['query']['post']>[1]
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
    const mutationDefaults = getPostGwApiV1BankInstructionsQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1BankInstructionsBulkMutationKey() {
  return ['gw', '/gw/api/v1/bank-instructions:bulk', 'POST'] as const
}

export function getPostGwApiV1BankInstructionsBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions:bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions:bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1)['bank-instructions:bulk']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['bank-instructions:bulk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1BankInstructionsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1['bank-instructions:bulk'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1BankInstructionsBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions:bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['bank-instructions:bulk']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v1)['bank-instructions:bulk']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1)['bank-instructions:bulk']['post']>[1]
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
    const mutationDefaults = getPostGwApiV1BankInstructionsBulkMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1EchoSignedJwtMutationKey() {
  return ['gw', '/gw/api/v1/echo/signed-jwt', 'POST'] as const
}

export function getPostGwApiV1EchoSignedJwtMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1.echo)['signed-jwt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1.echo)['signed-jwt']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1.echo)['signed-jwt']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1.echo)['signed-jwt']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1EchoSignedJwtMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1.echo['signed-jwt'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1EchoSignedJwt<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1.echo)['signed-jwt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1.echo)['signed-jwt']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v1.echo)['signed-jwt']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1.echo)['signed-jwt']['post']>[1]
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
    const mutationDefaults = getPostGwApiV1EchoSignedJwtMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1ExternalAssetTransfersMutationKey() {
  return ['gw', '/gw/api/v1/external-asset-transfers', 'POST'] as const
}

export function getPostGwApiV1ExternalAssetTransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['external-asset-transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['external-asset-transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1)['external-asset-transfers']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['external-asset-transfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1ExternalAssetTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1['external-asset-transfers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1ExternalAssetTransfers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['external-asset-transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['external-asset-transfers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v1)['external-asset-transfers']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1)['external-asset-transfers']['post']>[1]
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
    const mutationDefaults = getPostGwApiV1ExternalAssetTransfersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1ExternalAssetTransfersBulkMutationKey() {
  return ['gw', '/gw/api/v1/external-asset-transfers:bulk', 'POST'] as const
}

export function getPostGwApiV1ExternalAssetTransfersBulkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1)['external-asset-transfers:bulk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['external-asset-transfers:bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1)['external-asset-transfers:bulk']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['external-asset-transfers:bulk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1ExternalAssetTransfersBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1['external-asset-transfers:bulk'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1ExternalAssetTransfersBulk<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1)['external-asset-transfers:bulk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['external-asset-transfers:bulk']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v1)['external-asset-transfers:bulk']['post']>[0]
            options?: Parameters<
              (typeof client.gw.api.v1)['external-asset-transfers:bulk']['post']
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
    const mutationDefaults = getPostGwApiV1ExternalAssetTransfersBulkMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1ExternalCashTransfersMutationKey() {
  return ['gw', '/gw/api/v1/external-cash-transfers', 'POST'] as const
}

export function getPostGwApiV1ExternalCashTransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['external-cash-transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['external-cash-transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1)['external-cash-transfers']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['external-cash-transfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1ExternalCashTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1['external-cash-transfers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1ExternalCashTransfers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['external-cash-transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['external-cash-transfers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v1)['external-cash-transfers']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1)['external-cash-transfers']['post']>[1]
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
    const mutationDefaults = getPostGwApiV1ExternalCashTransfersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1ExternalCashTransfersQueryMutationKey() {
  return ['gw', '/gw/api/v1/external-cash-transfers/query', 'POST'] as const
}

export function getPostGwApiV1ExternalCashTransfersQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1)['external-cash-transfers']['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['external-cash-transfers']['query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1)['external-cash-transfers']['query']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['external-cash-transfers']['query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1ExternalCashTransfersQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1['external-cash-transfers'].query.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1ExternalCashTransfersQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1)['external-cash-transfers']['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.gw.api.v1)['external-cash-transfers']['query']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.gw.api.v1)['external-cash-transfers']['query']['post']
            >[0]
            options?: Parameters<
              (typeof client.gw.api.v1)['external-cash-transfers']['query']['post']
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
    const mutationDefaults = getPostGwApiV1ExternalCashTransfersQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1ExternalCashTransfersBulkMutationKey() {
  return ['gw', '/gw/api/v1/external-cash-transfers:bulk', 'POST'] as const
}

export function getPostGwApiV1ExternalCashTransfersBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['external-cash-transfers:bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['external-cash-transfers:bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1)['external-cash-transfers:bulk']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['external-cash-transfers:bulk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1ExternalCashTransfersBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1['external-cash-transfers:bulk'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1ExternalCashTransfersBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['external-cash-transfers:bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['external-cash-transfers:bulk']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v1)['external-cash-transfers:bulk']['post']>[0]
            options?: Parameters<
              (typeof client.gw.api.v1)['external-cash-transfers:bulk']['post']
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
    const mutationDefaults = getPostGwApiV1ExternalCashTransfersBulkMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1InstructionsCancelMutationKey() {
  return ['gw', '/gw/api/v1/instructions/cancel', 'POST'] as const
}

export function getPostGwApiV1InstructionsCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.instructions.cancel.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.instructions.cancel.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.gw.api.v1.instructions.cancel.post>[0]
      options?: Parameters<typeof client.gw.api.v1.instructions.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1InstructionsCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1.instructions.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1InstructionsCancel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.instructions.cancel.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.instructions.cancel.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.gw.api.v1.instructions.cancel.post>[0]
            options?: Parameters<typeof client.gw.api.v1.instructions.cancel.post>[1]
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
    const mutationDefaults = getPostGwApiV1InstructionsCancelMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1InstructionsCancelBulkMutationKey() {
  return ['gw', '/gw/api/v1/instructions/cancel:bulk', 'POST'] as const
}

export function getPostGwApiV1InstructionsCancelBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1.instructions)['cancel:bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1.instructions)['cancel:bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1.instructions)['cancel:bulk']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1.instructions)['cancel:bulk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1InstructionsCancelBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1.instructions['cancel:bulk'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1InstructionsCancelBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1.instructions)['cancel:bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1.instructions)['cancel:bulk']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v1.instructions)['cancel:bulk']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1.instructions)['cancel:bulk']['post']>[1]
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
    const mutationDefaults = getPostGwApiV1InstructionsCancelBulkMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1InstructionsQueryMutationKey() {
  return ['gw', '/gw/api/v1/instructions/query', 'POST'] as const
}

export function getPostGwApiV1InstructionsQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.instructions.query.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.instructions.query.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.gw.api.v1.instructions.query.post>[0]
      options?: Parameters<typeof client.gw.api.v1.instructions.query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1InstructionsQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1.instructions.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1InstructionsQuery<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.instructions.query.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.instructions.query.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.gw.api.v1.instructions.query.post>[0]
            options?: Parameters<typeof client.gw.api.v1.instructions.query.post>[1]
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
    const mutationDefaults = getPostGwApiV1InstructionsQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1InternalAssetTransfersMutationKey() {
  return ['gw', '/gw/api/v1/internal-asset-transfers', 'POST'] as const
}

export function getPostGwApiV1InternalAssetTransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['internal-asset-transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['internal-asset-transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1)['internal-asset-transfers']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['internal-asset-transfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1InternalAssetTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1['internal-asset-transfers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1InternalAssetTransfers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['internal-asset-transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['internal-asset-transfers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v1)['internal-asset-transfers']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1)['internal-asset-transfers']['post']>[1]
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
    const mutationDefaults = getPostGwApiV1InternalAssetTransfersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1InternalAssetTransfersBulkMutationKey() {
  return ['gw', '/gw/api/v1/internal-asset-transfers:bulk', 'POST'] as const
}

export function getPostGwApiV1InternalAssetTransfersBulkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1)['internal-asset-transfers:bulk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['internal-asset-transfers:bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1)['internal-asset-transfers:bulk']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['internal-asset-transfers:bulk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1InternalAssetTransfersBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1['internal-asset-transfers:bulk'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1InternalAssetTransfersBulk<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1)['internal-asset-transfers:bulk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['internal-asset-transfers:bulk']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v1)['internal-asset-transfers:bulk']['post']>[0]
            options?: Parameters<
              (typeof client.gw.api.v1)['internal-asset-transfers:bulk']['post']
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
    const mutationDefaults = getPostGwApiV1InternalAssetTransfersBulkMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1InternalCashTransfersMutationKey() {
  return ['gw', '/gw/api/v1/internal-cash-transfers', 'POST'] as const
}

export function getPostGwApiV1InternalCashTransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['internal-cash-transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['internal-cash-transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1)['internal-cash-transfers']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['internal-cash-transfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1InternalCashTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1['internal-cash-transfers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1InternalCashTransfers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['internal-cash-transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['internal-cash-transfers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v1)['internal-cash-transfers']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1)['internal-cash-transfers']['post']>[1]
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
    const mutationDefaults = getPostGwApiV1InternalCashTransfersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1InternalCashTransfersBulkMutationKey() {
  return ['gw', '/gw/api/v1/internal-cash-transfers:bulk', 'POST'] as const
}

export function getPostGwApiV1InternalCashTransfersBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['internal-cash-transfers:bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['internal-cash-transfers:bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1)['internal-cash-transfers:bulk']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['internal-cash-transfers:bulk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1InternalCashTransfersBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1['internal-cash-transfers:bulk'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1InternalCashTransfersBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['internal-cash-transfers:bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['internal-cash-transfers:bulk']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v1)['internal-cash-transfers:bulk']['post']>[0]
            options?: Parameters<
              (typeof client.gw.api.v1)['internal-cash-transfers:bulk']['post']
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
    const mutationDefaults = getPostGwApiV1InternalCashTransfersBulkMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1RestrictionsMutationKey() {
  return ['gw', '/gw/api/v1/restrictions', 'POST'] as const
}

export function getPostGwApiV1RestrictionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.restrictions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.gw.api.v1.restrictions.post>[0]
      options: Parameters<typeof client.gw.api.v1.restrictions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1RestrictionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1.restrictions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1Restrictions<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.restrictions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.restrictions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.gw.api.v1.restrictions.post>[0]
            options: Parameters<typeof client.gw.api.v1.restrictions.post>[1]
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
    const mutationDefaults = getPostGwApiV1RestrictionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1RestrictionsVerifyMutationKey() {
  return ['gw', '/gw/api/v1/restrictions/verify', 'POST'] as const
}

export function getPostGwApiV1RestrictionsVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.verify.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.verify.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.gw.api.v1.restrictions.verify.post>[0]
      options: Parameters<typeof client.gw.api.v1.restrictions.verify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1RestrictionsVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1.restrictions.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1RestrictionsVerify<
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.verify.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.restrictions.verify.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.gw.api.v1.restrictions.verify.post>[0]
            options: Parameters<typeof client.gw.api.v1.restrictions.verify.post>[1]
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
    const mutationDefaults = getPostGwApiV1RestrictionsVerifyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1SsoBrowserSessionsMutationKey() {
  return ['gw', '/gw/api/v1/sso-browser-sessions', 'POST'] as const
}

export function getPostGwApiV1SsoBrowserSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['sso-browser-sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['sso-browser-sessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1)['sso-browser-sessions']['post']>[0]
      options: Parameters<(typeof client.gw.api.v1)['sso-browser-sessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1SsoBrowserSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1['sso-browser-sessions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1SsoBrowserSessions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['sso-browser-sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['sso-browser-sessions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v1)['sso-browser-sessions']['post']>[0]
            options: Parameters<(typeof client.gw.api.v1)['sso-browser-sessions']['post']>[1]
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
    const mutationDefaults = getPostGwApiV1SsoBrowserSessionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1SsoSessionsMutationKey() {
  return ['gw', '/gw/api/v1/sso-sessions', 'POST'] as const
}

export function getPostGwApiV1SsoSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['sso-sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['sso-sessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1)['sso-sessions']['post']>[0]
      options: Parameters<(typeof client.gw.api.v1)['sso-sessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1SsoSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1['sso-sessions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1SsoSessions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['sso-sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['sso-sessions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v1)['sso-sessions']['post']>[0]
            options: Parameters<(typeof client.gw.api.v1)['sso-sessions']['post']>[1]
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
    const mutationDefaults = getPostGwApiV1SsoSessionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1StatementsMutationKey() {
  return ['gw', '/gw/api/v1/statements', 'POST'] as const
}

export function getPostGwApiV1StatementsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.statements.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.gw.api.v1.statements.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.gw.api.v1.statements.post>[0]
      options: Parameters<typeof client.gw.api.v1.statements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1StatementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1.statements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1Statements<
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.statements.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.statements.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.gw.api.v1.statements.post>[0]
            options: Parameters<typeof client.gw.api.v1.statements.post>[1]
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
    const mutationDefaults = getPostGwApiV1StatementsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1TaxDocumentsMutationKey() {
  return ['gw', '/gw/api/v1/tax-documents', 'POST'] as const
}

export function getPostGwApiV1TaxDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1)['tax-documents']['post']>[0]
      options: Parameters<(typeof client.gw.api.v1)['tax-documents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1TaxDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1['tax-documents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1TaxDocuments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v1)['tax-documents']['post']>[0]
            options: Parameters<(typeof client.gw.api.v1)['tax-documents']['post']>[1]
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
    const mutationDefaults = getPostGwApiV1TaxDocumentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1TaxVouchersMutationKey() {
  return ['gw', '/gw/api/v1/tax-vouchers', 'POST'] as const
}

export function getPostGwApiV1TaxVouchersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1TaxVouchersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1['tax-vouchers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1TaxVouchers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['post']>[1]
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
    const mutationDefaults = getPostGwApiV1TaxVouchersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV1TradeConfirmationsMutationKey() {
  return ['gw', '/gw/api/v1/trade-confirmations', 'POST'] as const
}

export function getPostGwApiV1TradeConfirmationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v1)['trade-confirmations']['post']>[0]
      options: Parameters<(typeof client.gw.api.v1)['trade-confirmations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV1TradeConfirmationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1['trade-confirmations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV1TradeConfirmations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v1)['trade-confirmations']['post']>[0]
            options: Parameters<(typeof client.gw.api.v1)['trade-confirmations']['post']>[1]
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
    const mutationDefaults = getPostGwApiV1TradeConfirmationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV2ExternalAssetTransfersMutationKey() {
  return ['gw', '/gw/api/v2/external-asset-transfers', 'POST'] as const
}

export function getPostGwApiV2ExternalAssetTransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v2)['external-asset-transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v2)['external-asset-transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v2)['external-asset-transfers']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v2)['external-asset-transfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV2ExternalAssetTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v2['external-asset-transfers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV2ExternalAssetTransfers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v2)['external-asset-transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v2)['external-asset-transfers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v2)['external-asset-transfers']['post']>[0]
            options?: Parameters<(typeof client.gw.api.v2)['external-asset-transfers']['post']>[1]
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
    const mutationDefaults = getPostGwApiV2ExternalAssetTransfersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGwApiV2ExternalAssetTransfersBulkMutationKey() {
  return ['gw', '/gw/api/v2/external-asset-transfers:bulk', 'POST'] as const
}

export function getPostGwApiV2ExternalAssetTransfersBulkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v2)['external-asset-transfers:bulk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v2)['external-asset-transfers:bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gw.api.v2)['external-asset-transfers:bulk']['post']>[0]
      options?: Parameters<(typeof client.gw.api.v2)['external-asset-transfers:bulk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGwApiV2ExternalAssetTransfersBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v2['external-asset-transfers:bulk'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostGwApiV2ExternalAssetTransfersBulk<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v2)['external-asset-transfers:bulk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v2)['external-asset-transfers:bulk']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gw.api.v2)['external-asset-transfers:bulk']['post']>[0]
            options?: Parameters<
              (typeof client.gw.api.v2)['external-asset-transfers:bulk']['post']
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
    const mutationDefaults = getPostGwApiV2ExternalAssetTransfersBulkMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauth2ApiV1TokenMutationKey() {
  return ['oauth2', '/oauth2/api/v1/token', 'POST'] as const
}

export function getPostOauth2ApiV1TokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.api.v1.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.api.v1.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth2.api.v1.token.post>[0]
      options?: Parameters<typeof client.oauth2.api.v1.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2ApiV1TokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.api.v1.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauth2ApiV1Token<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.api.v1.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth2.api.v1.token.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.oauth2.api.v1.token.post>[0]
            options?: Parameters<typeof client.oauth2.api.v1.token.post>[1]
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
    const mutationDefaults = getPostOauth2ApiV1TokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiFaFaPresetGetMutationKey() {
  return ['v1', '/v1/api/fa/fa-preset/get', 'POST'] as const
}

export function getPostV1ApiFaFaPresetGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa)['fa-preset']['get']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa)['fa-preset']['get']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.api.fa)['fa-preset']['get']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa)['fa-preset']['get']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiFaFaPresetGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fa['fa-preset'].get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiFaFaPresetGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa)['fa-preset']['get']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.api.fa)['fa-preset']['get']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.api.fa)['fa-preset']['get']['post']>[0]
            options?: Parameters<(typeof client.v1.api.fa)['fa-preset']['get']['post']>[1]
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
    const mutationDefaults = getPostV1ApiFaFaPresetGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiFaFaPresetSaveMutationKey() {
  return ['v1', '/v1/api/fa/fa-preset/save', 'POST'] as const
}

export function getPostV1ApiFaFaPresetSaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa)['fa-preset']['save']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa)['fa-preset']['save']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.api.fa)['fa-preset']['save']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa)['fa-preset']['save']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiFaFaPresetSaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fa['fa-preset'].save.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiFaFaPresetSave<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa)['fa-preset']['save']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.api.fa)['fa-preset']['save']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.api.fa)['fa-preset']['save']['post']>[0]
            options?: Parameters<(typeof client.v1.api.fa)['fa-preset']['save']['post']>[1]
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
    const mutationDefaults = getPostV1ApiFaFaPresetSaveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiFaIsFullMasterMutationKey() {
  return ['v1', '/v1/api/fa/is-full-master', 'POST'] as const
}

export function getPostV1ApiFaIsFullMasterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa)['is-full-master']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa)['is-full-master']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.api.fa)['is-full-master']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa)['is-full-master']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiFaIsFullMasterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fa['is-full-master'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiFaIsFullMaster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa)['is-full-master']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.api.fa)['is-full-master']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.api.fa)['is-full-master']['post']>[0]
            options?: Parameters<(typeof client.v1.api.fa)['is-full-master']['post']>[1]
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
    const mutationDefaults = getPostV1ApiFaIsFullMasterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiFaModelAccountsDetailsMutationKey() {
  return ['v1', '/v1/api/fa/model/accounts-details', 'POST'] as const
}

export function getPostV1ApiFaModelAccountsDetailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa.model)['accounts-details']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa.model)['accounts-details']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.api.fa.model)['accounts-details']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa.model)['accounts-details']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiFaModelAccountsDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fa.model['accounts-details'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiFaModelAccountsDetails<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa.model)['accounts-details']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.api.fa.model)['accounts-details']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.api.fa.model)['accounts-details']['post']>[0]
            options?: Parameters<(typeof client.v1.api.fa.model)['accounts-details']['post']>[1]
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
    const mutationDefaults = getPostV1ApiFaModelAccountsDetailsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiFaModelCashAnalyzerMutationKey() {
  return ['v1', '/v1/api/fa/model/cash-analyzer', 'POST'] as const
}

export function getPostV1ApiFaModelCashAnalyzerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa.model)['cash-analyzer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa.model)['cash-analyzer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.api.fa.model)['cash-analyzer']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa.model)['cash-analyzer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiFaModelCashAnalyzerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fa.model['cash-analyzer'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiFaModelCashAnalyzer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa.model)['cash-analyzer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.api.fa.model)['cash-analyzer']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.api.fa.model)['cash-analyzer']['post']>[0]
            options?: Parameters<(typeof client.v1.api.fa.model)['cash-analyzer']['post']>[1]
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
    const mutationDefaults = getPostV1ApiFaModelCashAnalyzerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiFaModelInvestDivestMutationKey() {
  return ['v1', '/v1/api/fa/model/invest-divest', 'POST'] as const
}

export function getPostV1ApiFaModelInvestDivestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa.model)['invest-divest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa.model)['invest-divest']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.api.fa.model)['invest-divest']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa.model)['invest-divest']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiFaModelInvestDivestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fa.model['invest-divest'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiFaModelInvestDivest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa.model)['invest-divest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.api.fa.model)['invest-divest']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.api.fa.model)['invest-divest']['post']>[0]
            options?: Parameters<(typeof client.v1.api.fa.model)['invest-divest']['post']>[1]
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
    const mutationDefaults = getPostV1ApiFaModelInvestDivestMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiFaModelInvestDivestPositionsMutationKey() {
  return ['v1', '/v1/api/fa/model/invest-divest-positions', 'POST'] as const
}

export function getPostV1ApiFaModelInvestDivestPositionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.api.fa.model)['invest-divest-positions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa.model)['invest-divest-positions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.api.fa.model)['invest-divest-positions']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa.model)['invest-divest-positions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiFaModelInvestDivestPositionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fa.model['invest-divest-positions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiFaModelInvestDivestPositions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.api.fa.model)['invest-divest-positions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.api.fa.model)['invest-divest-positions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.api.fa.model)['invest-divest-positions']['post']>[0]
            options?: Parameters<
              (typeof client.v1.api.fa.model)['invest-divest-positions']['post']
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
    const mutationDefaults = getPostV1ApiFaModelInvestDivestPositionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiFaModelListMutationKey() {
  return ['v1', '/v1/api/fa/model/list', 'POST'] as const
}

export function getPostV1ApiFaModelListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fa.model.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.api.fa.model.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.fa.model.list.post>[0]
      options?: Parameters<typeof client.v1.api.fa.model.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiFaModelListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fa.model.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiFaModelList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fa.model.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.fa.model.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.fa.model.list.post>[0]
            options?: Parameters<typeof client.v1.api.fa.model.list.post>[1]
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
    const mutationDefaults = getPostV1ApiFaModelListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiFaModelPositionsMutationKey() {
  return ['v1', '/v1/api/fa/model/positions', 'POST'] as const
}

export function getPostV1ApiFaModelPositionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.fa.model.positions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.fa.model.positions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.fa.model.positions.post>[0]
      options?: Parameters<typeof client.v1.api.fa.model.positions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiFaModelPositionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fa.model.positions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiFaModelPositions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.fa.model.positions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.fa.model.positions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.fa.model.positions.post>[0]
            options?: Parameters<typeof client.v1.api.fa.model.positions.post>[1]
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
    const mutationDefaults = getPostV1ApiFaModelPositionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiFaModelRebalanceToExistingTargetsMutationKey() {
  return ['v1', '/v1/api/fa/model/rebalance/to-existing-targets', 'POST'] as const
}

export function getPostV1ApiFaModelRebalanceToExistingTargetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-existing-targets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-existing-targets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.api.fa.model.rebalance)['to-existing-targets']['post']>[0]
      options?: Parameters<
        (typeof client.v1.api.fa.model.rebalance)['to-existing-targets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiFaModelRebalanceToExistingTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fa.model.rebalance['to-existing-targets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiFaModelRebalanceToExistingTargets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-existing-targets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-existing-targets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.v1.api.fa.model.rebalance)['to-existing-targets']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.api.fa.model.rebalance)['to-existing-targets']['post']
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
    const mutationDefaults = getPostV1ApiFaModelRebalanceToExistingTargetsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiFaModelRebalanceToNewTargetsMutationKey() {
  return ['v1', '/v1/api/fa/model/rebalance/to-new-targets', 'POST'] as const
}

export function getPostV1ApiFaModelRebalanceToNewTargetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-new-targets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-new-targets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.api.fa.model.rebalance)['to-new-targets']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa.model.rebalance)['to-new-targets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiFaModelRebalanceToNewTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fa.model.rebalance['to-new-targets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiFaModelRebalanceToNewTargets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-new-targets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-new-targets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.api.fa.model.rebalance)['to-new-targets']['post']>[0]
            options?: Parameters<
              (typeof client.v1.api.fa.model.rebalance)['to-new-targets']['post']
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
    const mutationDefaults = getPostV1ApiFaModelRebalanceToNewTargetsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiFaModelRebalanceToSpecificTargetsMutationKey() {
  return ['v1', '/v1/api/fa/model/rebalance/to-specific-targets', 'POST'] as const
}

export function getPostV1ApiFaModelRebalanceToSpecificTargetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-specific-targets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-specific-targets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.api.fa.model.rebalance)['to-specific-targets']['post']>[0]
      options?: Parameters<
        (typeof client.v1.api.fa.model.rebalance)['to-specific-targets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiFaModelRebalanceToSpecificTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fa.model.rebalance['to-specific-targets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiFaModelRebalanceToSpecificTargets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-specific-targets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.v1.api.fa.model.rebalance)['to-specific-targets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.v1.api.fa.model.rebalance)['to-specific-targets']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.api.fa.model.rebalance)['to-specific-targets']['post']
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
    const mutationDefaults = getPostV1ApiFaModelRebalanceToSpecificTargetsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiFaModelSaveMutationKey() {
  return ['v1', '/v1/api/fa/model/save', 'POST'] as const
}

export function getPostV1ApiFaModelSaveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fa.model.save.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.api.fa.model.save.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.fa.model.save.post>[0]
      options?: Parameters<typeof client.v1.api.fa.model.save.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiFaModelSaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fa.model.save.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiFaModelSave<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fa.model.save.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.fa.model.save.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.fa.model.save.post>[0]
            options?: Parameters<typeof client.v1.api.fa.model.save.post>[1]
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
    const mutationDefaults = getPostV1ApiFaModelSaveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiFaModelSubmitTransfersMutationKey() {
  return ['v1', '/v1/api/fa/model/submit-transfers', 'POST'] as const
}

export function getPostV1ApiFaModelSubmitTransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa.model)['submit-transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa.model)['submit-transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.api.fa.model)['submit-transfers']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa.model)['submit-transfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiFaModelSubmitTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fa.model['submit-transfers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiFaModelSubmitTransfers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa.model)['submit-transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.api.fa.model)['submit-transfers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.api.fa.model)['submit-transfers']['post']>[0]
            options?: Parameters<(typeof client.v1.api.fa.model)['submit-transfers']['post']>[1]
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
    const mutationDefaults = getPostV1ApiFaModelSubmitTransfersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiFaModelSummaryMutationKey() {
  return ['v1', '/v1/api/fa/model/summary', 'POST'] as const
}

export function getPostV1ApiFaModelSummaryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fa.model.summary.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.fa.model.summary.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.fa.model.summary.post>[0]
      options?: Parameters<typeof client.v1.api.fa.model.summary.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiFaModelSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fa.model.summary.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiFaModelSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fa.model.summary.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.fa.model.summary.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.fa.model.summary.post>[0]
            options?: Parameters<typeof client.v1.api.fa.model.summary.post>[1]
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
    const mutationDefaults = getPostV1ApiFaModelSummaryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiFaModelTwsInvestDivestMutationKey() {
  return ['v1', '/v1/api/fa/model/tws-invest-divest', 'POST'] as const
}

export function getPostV1ApiFaModelTwsInvestDivestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa.model)['tws-invest-divest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.fa.model)['tws-invest-divest']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.api.fa.model)['tws-invest-divest']['post']>[0]
      options?: Parameters<(typeof client.v1.api.fa.model)['tws-invest-divest']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiFaModelTwsInvestDivestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fa.model['tws-invest-divest'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiFaModelTwsInvestDivest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.fa.model)['tws-invest-divest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.api.fa.model)['tws-invest-divest']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.api.fa.model)['tws-invest-divest']['post']>[0]
            options?: Parameters<(typeof client.v1.api.fa.model)['tws-invest-divest']['post']>[1]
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
    const mutationDefaults = getPostV1ApiFaModelTwsInvestDivestMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiFyiDeliveryoptionsDeviceMutationKey() {
  return ['v1', '/v1/api/fyi/deliveryoptions/device', 'POST'] as const
}

export function getPostV1ApiFyiDeliveryoptionsDeviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.device.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.device.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.fyi.deliveryoptions.device.post>[0]
      options?: Parameters<typeof client.v1.api.fyi.deliveryoptions.device.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiFyiDeliveryoptionsDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fyi.deliveryoptions.device.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiFyiDeliveryoptionsDevice<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.device.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.device.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.fyi.deliveryoptions.device.post>[0]
            options?: Parameters<typeof client.v1.api.fyi.deliveryoptions.device.post>[1]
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
    const mutationDefaults = getPostV1ApiFyiDeliveryoptionsDeviceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiFyiSettingsTypecodeMutationKey() {
  return ['v1', '/v1/api/fyi/settings/{typecode}', 'POST'] as const
}

export function getPostV1ApiFyiSettingsTypecodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.settings>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.api.fyi.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.settings>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.api.fyi.settings>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.api.fyi.settings>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiFyiSettingsTypecodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fyi.settings(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiFyiSettingsTypecode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.settings>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.api.fyi.settings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.settings>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.api.fyi.settings>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.api.fyi.settings>['post']>[1]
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
    const mutationDefaults = getPostV1ApiFyiSettingsTypecodeMutationOptions<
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

export function getPostV1ApiIserverAccountMutationKey() {
  return ['v1', '/v1/api/iserver/account', 'POST'] as const
}

export function getPostV1ApiIserverAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.iserver.account.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.iserver.account.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.account.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.account.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.iserver.account.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.account.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.iserver.account.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.account.post>[1]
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
    const mutationDefaults = getPostV1ApiIserverAccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ApiIserverAccountAllocationGroupQueryKey() {
  return ['v1', '/v1/api/iserver/account/allocation/group'] as const
}

export function getV1ApiIserverAccountAllocationGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverAccountAllocationGroupQueryKey>
  >({
    queryKey: getV1ApiIserverAccountAllocationGroupQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.account.allocation.group.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverAccountAllocationGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverAccountAllocationGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiIserverAccountAllocationGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutV1ApiIserverAccountAllocationGroupMutationKey() {
  return ['v1', '/v1/api/iserver/account/allocation/group', 'PUT'] as const
}

export function getPutV1ApiIserverAccountAllocationGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.iserver.account.allocation.group.put>[0]
      options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ApiIserverAccountAllocationGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.account.allocation.group.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutV1ApiIserverAccountAllocationGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.iserver.account.allocation.group.put>[0]
            options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.put>[1]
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
    const mutationDefaults = getPutV1ApiIserverAccountAllocationGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiIserverAccountAllocationGroupMutationKey() {
  return ['v1', '/v1/api/iserver/account/allocation/group', 'POST'] as const
}

export function getPostV1ApiIserverAccountAllocationGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.iserver.account.allocation.group.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverAccountAllocationGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.account.allocation.group.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverAccountAllocationGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.iserver.account.allocation.group.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.post>[1]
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
    const mutationDefaults = getPostV1ApiIserverAccountAllocationGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiIserverAccountAllocationGroupDeleteMutationKey() {
  return ['v1', '/v1/api/iserver/account/allocation/group/delete', 'POST'] as const
}

export function getPostV1ApiIserverAccountAllocationGroupDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.iserver.account.allocation.group.delete.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverAccountAllocationGroupDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.account.allocation.group.delete.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverAccountAllocationGroupDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.iserver.account.allocation.group.delete.post>[0]
            options?: Parameters<
              typeof client.v1.api.iserver.account.allocation.group.delete.post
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
    const mutationDefaults = getPostV1ApiIserverAccountAllocationGroupDeleteMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiIserverAccountAllocationGroupSingleMutationKey() {
  return ['v1', '/v1/api/iserver/account/allocation/group/single', 'POST'] as const
}

export function getPostV1ApiIserverAccountAllocationGroupSingleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.single.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.single.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.iserver.account.allocation.group.single.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.account.allocation.group.single.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverAccountAllocationGroupSingleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.account.allocation.group.single.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverAccountAllocationGroupSingle<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.single.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.group.single.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.iserver.account.allocation.group.single.post>[0]
            options?: Parameters<
              typeof client.v1.api.iserver.account.allocation.group.single.post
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
    const mutationDefaults = getPostV1ApiIserverAccountAllocationGroupSingleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ApiIserverAccountAllocationPresetsQueryKey() {
  return ['v1', '/v1/api/iserver/account/allocation/presets'] as const
}

export function getV1ApiIserverAccountAllocationPresetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.api.iserver.account.allocation.presets.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverAccountAllocationPresetsQueryKey>
  >({
    queryKey: getV1ApiIserverAccountAllocationPresetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.account.allocation.presets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverAccountAllocationPresets<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverAccountAllocationPresetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.iserver.account.allocation.presets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiIserverAccountAllocationPresetsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1ApiIserverAccountAllocationPresetsMutationKey() {
  return ['v1', '/v1/api/iserver/account/allocation/presets', 'POST'] as const
}

export function getPostV1ApiIserverAccountAllocationPresetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.iserver.account.allocation.presets.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.account.allocation.presets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverAccountAllocationPresetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.account.allocation.presets.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverAccountAllocationPresets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.presets.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.iserver.account.allocation.presets.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.account.allocation.presets.post>[1]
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
    const mutationDefaults = getPostV1ApiIserverAccountAllocationPresetsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiIserverAccountAccountIdAlertMutationKey() {
  return ['v1', '/v1/api/iserver/account/{accountId}/alert', 'POST'] as const
}

export function getPostV1ApiIserverAccountAccountIdAlertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.api.iserver.account>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.api.iserver.account>['alert']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.api.iserver.account>['alert']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverAccountAccountIdAlertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.account(params).alert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverAccountAccountIdAlert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.api.iserver.account>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.api.iserver.account>['alert']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.api.iserver.account>['alert']['post']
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
    const mutationDefaults = getPostV1ApiIserverAccountAccountIdAlertMutationOptions<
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

export function getPostV1ApiIserverAccountAccountIdAlertActivateMutationKey() {
  return ['v1', '/v1/api/iserver/account/{accountId}/alert/activate', 'POST'] as const
}

export function getPostV1ApiIserverAccountAccountIdAlertActivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.api.iserver.account>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']['activate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.api.iserver.account>['alert']['activate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.api.iserver.account>['alert']['activate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverAccountAccountIdAlertActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver
        .account(params)
        .alert.activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverAccountAccountIdAlertActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.api.iserver.account>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.api.iserver.account>['alert']['activate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.api.iserver.account>['alert']['activate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.api.iserver.account>['alert']['activate']['post']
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
    const mutationDefaults = getPostV1ApiIserverAccountAccountIdAlertActivateMutationOptions<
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

export function getPostV1ApiIserverAccountAccountIdOrderOrderIdMutationKey() {
  return ['v1', '/v1/api/iserver/account/{accountId}/order/{orderId}', 'POST'] as const
}

export function getPostV1ApiIserverAccountAccountIdOrderOrderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  params2: Parameters<ReturnType<typeof client.v1.api.iserver.account>['order']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverAccountAccountIdOrderOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver
        .account(params)
        .order(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverAccountAccountIdOrderOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.api.iserver.account>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.api.iserver.account>['order']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['post']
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
    const mutationDefaults = getPostV1ApiIserverAccountAccountIdOrderOrderIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteV1ApiIserverAccountAccountIdOrderOrderIdMutationKey() {
  return ['v1', '/v1/api/iserver/account/{accountId}/order/{orderId}', 'DELETE'] as const
}

export function getDeleteV1ApiIserverAccountAccountIdOrderOrderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  params2: Parameters<ReturnType<typeof client.v1.api.iserver.account>['order']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ApiIserverAccountAccountIdOrderOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver
        .account(params)
        .order(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1ApiIserverAccountAccountIdOrderOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.api.iserver.account>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.api.iserver.account>['order']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.api.iserver.account>['order']>['delete']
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
    const mutationDefaults = getDeleteV1ApiIserverAccountAccountIdOrderOrderIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiIserverAccountAccountIdOrdersMutationKey() {
  return ['v1', '/v1/api/iserver/account/{accountId}/orders', 'POST'] as const
}

export function getPostV1ApiIserverAccountAccountIdOrdersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.api.iserver.account>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverAccountAccountIdOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.account(params).orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverAccountAccountIdOrders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.api.iserver.account>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.api.iserver.account>['orders']['post']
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
    const mutationDefaults = getPostV1ApiIserverAccountAccountIdOrdersMutationOptions<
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

export function getPostV1ApiIserverAccountAccountIdOrdersWhatifMutationKey() {
  return ['v1', '/v1/api/iserver/account/{accountId}/orders/whatif', 'POST'] as const
}

export function getPostV1ApiIserverAccountAccountIdOrdersWhatifMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['whatif']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.api.iserver.account>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['whatif']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.api.iserver.account>['orders']['whatif']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.api.iserver.account>['orders']['whatif']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverAccountAccountIdOrdersWhatifMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver
        .account(params)
        .orders.whatif.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverAccountAccountIdOrdersWhatif<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['whatif']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.api.iserver.account>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.api.iserver.account>['orders']['whatif']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.api.iserver.account>['orders']['whatif']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.api.iserver.account>['orders']['whatif']['post']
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
    const mutationDefaults = getPostV1ApiIserverAccountAccountIdOrdersWhatifMutationOptions<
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

export function getPostV1ApiIserverAccountModelCodeOrdersMutationKey() {
  return ['v1', '/v1/api/iserver/account/{modelCode}/orders', 'POST'] as const
}

export function getPostV1ApiIserverAccountModelCodeOrdersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.api.iserver.account>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverAccountModelCodeOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.account(params).orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverAccountModelCodeOrders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.api.iserver.account>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.api.iserver.account>['orders']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.api.iserver.account>['orders']['post']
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
    const mutationDefaults = getPostV1ApiIserverAccountModelCodeOrdersMutationOptions<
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

export function getPostV1ApiIserverAuthSsodhInitMutationKey() {
  return ['v1', '/v1/api/iserver/auth/ssodh/init', 'POST'] as const
}

export function getPostV1ApiIserverAuthSsodhInitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.auth.ssodh.init.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.auth.ssodh.init.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.iserver.auth.ssodh.init.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.auth.ssodh.init.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverAuthSsodhInitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.auth.ssodh.init.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverAuthSsodhInit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.auth.ssodh.init.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.auth.ssodh.init.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.iserver.auth.ssodh.init.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.auth.ssodh.init.post>[1]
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
    const mutationDefaults = getPostV1ApiIserverAuthSsodhInitMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiIserverAuthStatusMutationKey() {
  return ['v1', '/v1/api/iserver/auth/status', 'POST'] as const
}

export function getPostV1ApiIserverAuthStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.auth.status.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.auth.status.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.api.iserver.auth.status.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.auth.status.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverAuthStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.auth.status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverAuthStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.auth.status.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.auth.status.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.api.iserver.auth.status.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.auth.status.post>[1]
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
    const mutationDefaults = getPostV1ApiIserverAuthStatusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiIserverContractRulesMutationKey() {
  return ['v1', '/v1/api/iserver/contract/rules', 'POST'] as const
}

export function getPostV1ApiIserverContractRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.contract.rules.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.contract.rules.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.iserver.contract.rules.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.contract.rules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverContractRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.contract.rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverContractRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.contract.rules.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.contract.rules.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.iserver.contract.rules.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.contract.rules.post>[1]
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
    const mutationDefaults = getPostV1ApiIserverContractRulesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiIserverDynaccountMutationKey() {
  return ['v1', '/v1/api/iserver/dynaccount', 'POST'] as const
}

export function getPostV1ApiIserverDynaccountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.dynaccount.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.dynaccount.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.iserver.dynaccount.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.dynaccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverDynaccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.dynaccount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverDynaccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.dynaccount.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.dynaccount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.iserver.dynaccount.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.dynaccount.post>[1]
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
    const mutationDefaults = getPostV1ApiIserverDynaccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiIserverMarketdataUnsubscribeMutationKey() {
  return ['v1', '/v1/api/iserver/marketdata/unsubscribe', 'POST'] as const
}

export function getPostV1ApiIserverMarketdataUnsubscribeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribe.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribe.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.iserver.marketdata.unsubscribe.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.marketdata.unsubscribe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverMarketdataUnsubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.marketdata.unsubscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverMarketdataUnsubscribe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribe.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribe.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.iserver.marketdata.unsubscribe.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.marketdata.unsubscribe.post>[1]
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
    const mutationDefaults = getPostV1ApiIserverMarketdataUnsubscribeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiIserverNotificationMutationKey() {
  return ['v1', '/v1/api/iserver/notification', 'POST'] as const
}

export function getPostV1ApiIserverNotificationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.notification.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.notification.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.iserver.notification.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.notification.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.notification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverNotification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.notification.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.notification.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.iserver.notification.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.notification.post>[1]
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
    const mutationDefaults = getPostV1ApiIserverNotificationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiIserverQuestionsSuppressMutationKey() {
  return ['v1', '/v1/api/iserver/questions/suppress', 'POST'] as const
}

export function getPostV1ApiIserverQuestionsSuppressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.questions.suppress.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.questions.suppress.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.iserver.questions.suppress.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.questions.suppress.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverQuestionsSuppressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.questions.suppress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverQuestionsSuppress<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.questions.suppress.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.questions.suppress.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.iserver.questions.suppress.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.questions.suppress.post>[1]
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
    const mutationDefaults = getPostV1ApiIserverQuestionsSuppressMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiIserverQuestionsSuppressResetMutationKey() {
  return ['v1', '/v1/api/iserver/questions/suppress/reset', 'POST'] as const
}

export function getPostV1ApiIserverQuestionsSuppressResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.questions.suppress.reset.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.questions.suppress.reset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.api.iserver.questions.suppress.reset.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.questions.suppress.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverQuestionsSuppressResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.questions.suppress.reset.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverQuestionsSuppressReset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.questions.suppress.reset.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.questions.suppress.reset.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.api.iserver.questions.suppress.reset.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.questions.suppress.reset.post>[1]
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
    const mutationDefaults = getPostV1ApiIserverQuestionsSuppressResetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiIserverReplyReplyIdMutationKey() {
  return ['v1', '/v1/api/iserver/reply/{replyId}', 'POST'] as const
}

export function getPostV1ApiIserverReplyReplyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.reply>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.api.iserver.reply>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.reply>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.api.iserver.reply>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.api.iserver.reply>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverReplyReplyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.reply(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverReplyReplyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.reply>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.api.iserver.reply>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.reply>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.api.iserver.reply>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.api.iserver.reply>['post']>[1]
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
    const mutationDefaults = getPostV1ApiIserverReplyReplyIdMutationOptions<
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

export function getPostV1ApiIserverScannerRunMutationKey() {
  return ['v1', '/v1/api/iserver/scanner/run', 'POST'] as const
}

export function getPostV1ApiIserverScannerRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.scanner.run.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.scanner.run.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.iserver.scanner.run.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.scanner.run.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverScannerRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.scanner.run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverScannerRun<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.scanner.run.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.scanner.run.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.iserver.scanner.run.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.scanner.run.post>[1]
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
    const mutationDefaults = getPostV1ApiIserverScannerRunMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ApiIserverSecdefSearchQueryKey(
  options?: Parameters<typeof client.v1.api.iserver.secdef.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/secdef/search', keyArgs] as const
}

export function getV1ApiIserverSecdefSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.api.iserver.secdef.search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverSecdefSearchQueryKey>
  >({
    queryKey: getV1ApiIserverSecdefSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.secdef.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverSecdefSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverSecdefSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.iserver.secdef.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ApiIserverSecdefSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1ApiIserverSecdefSearchMutationKey() {
  return ['v1', '/v1/api/iserver/secdef/search', 'POST'] as const
}

export function getPostV1ApiIserverSecdefSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.iserver.secdef.search.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.secdef.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverSecdefSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.secdef.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverSecdefSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.secdef.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.iserver.secdef.search.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.secdef.search.post>[1]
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
    const mutationDefaults = getPostV1ApiIserverSecdefSearchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ApiIserverWatchlistQueryKey(
  options: Parameters<typeof client.v1.api.iserver.watchlist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/watchlist', keyArgs] as const
}

export function getV1ApiIserverWatchlistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.get>>['error'], null>,
>(options: Parameters<typeof client.v1.api.iserver.watchlist.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverWatchlistQueryKey>
  >({
    queryKey: getV1ApiIserverWatchlistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.watchlist.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverWatchlist<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverWatchlistQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.api.iserver.watchlist.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1ApiIserverWatchlistQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1ApiIserverWatchlistMutationKey() {
  return ['v1', '/v1/api/iserver/watchlist', 'POST'] as const
}

export function getPostV1ApiIserverWatchlistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.iserver.watchlist.post>[0]
      options?: Parameters<typeof client.v1.api.iserver.watchlist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiIserverWatchlistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.watchlist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiIserverWatchlist<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.iserver.watchlist.post>[0]
            options?: Parameters<typeof client.v1.api.iserver.watchlist.post>[1]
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
    const mutationDefaults = getPostV1ApiIserverWatchlistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteV1ApiIserverWatchlistMutationKey() {
  return ['v1', '/v1/api/iserver/watchlist', 'DELETE'] as const
}

export function getDeleteV1ApiIserverWatchlistMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.api.iserver.watchlist.delete>[0]
      options: Parameters<typeof client.v1.api.iserver.watchlist.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ApiIserverWatchlistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver.watchlist.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1ApiIserverWatchlist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.watchlist.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.api.iserver.watchlist.delete>[0]
            options: Parameters<typeof client.v1.api.iserver.watchlist.delete>[1]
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
    const mutationDefaults = getDeleteV1ApiIserverWatchlistMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiLogoutMutationKey() {
  return ['v1', '/v1/api/logout', 'POST'] as const
}

export function getPostV1ApiLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.api.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.api.logout.post>[0]
      options?: Parameters<typeof client.v1.api.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.api.logout.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.api.logout.post>[0]
            options?: Parameters<typeof client.v1.api.logout.post>[1]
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
    const mutationDefaults = getPostV1ApiLogoutMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiOauthAccessTokenMutationKey() {
  return ['v1', '/v1/api/oauth/access_token', 'POST'] as const
}

export function getPostV1ApiOauthAccessTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.oauth.access_token.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.oauth.access_token.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.api.oauth.access_token.post>[0]
      options?: Parameters<typeof client.v1.api.oauth.access_token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiOauthAccessTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.oauth.access_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiOauthAccessToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.oauth.access_token.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.oauth.access_token.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.api.oauth.access_token.post>[0]
            options?: Parameters<typeof client.v1.api.oauth.access_token.post>[1]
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
    const mutationDefaults = getPostV1ApiOauthAccessTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiOauthLiveSessionTokenMutationKey() {
  return ['v1', '/v1/api/oauth/live_session_token', 'POST'] as const
}

export function getPostV1ApiOauthLiveSessionTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.oauth.live_session_token.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.oauth.live_session_token.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.api.oauth.live_session_token.post>[0]
      options?: Parameters<typeof client.v1.api.oauth.live_session_token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiOauthLiveSessionTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.oauth.live_session_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiOauthLiveSessionToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.oauth.live_session_token.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.oauth.live_session_token.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.api.oauth.live_session_token.post>[0]
            options?: Parameters<typeof client.v1.api.oauth.live_session_token.post>[1]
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
    const mutationDefaults = getPostV1ApiOauthLiveSessionTokenMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiOauthRequestTokenMutationKey() {
  return ['v1', '/v1/api/oauth/request_token', 'POST'] as const
}

export function getPostV1ApiOauthRequestTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.oauth.request_token.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.oauth.request_token.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.api.oauth.request_token.post>[0]
      options?: Parameters<typeof client.v1.api.oauth.request_token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiOauthRequestTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.oauth.request_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiOauthRequestToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.oauth.request_token.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.oauth.request_token.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.api.oauth.request_token.post>[0]
            options?: Parameters<typeof client.v1.api.oauth.request_token.post>[1]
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
    const mutationDefaults = getPostV1ApiOauthRequestTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiPaAllocationMutationKey() {
  return ['v1', '/v1/api/pa/allocation', 'POST'] as const
}

export function getPostV1ApiPaAllocationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.pa.allocation.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.api.pa.allocation.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.pa.allocation.post>[0]
      options?: Parameters<typeof client.v1.api.pa.allocation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiPaAllocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.pa.allocation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiPaAllocation<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.pa.allocation.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.pa.allocation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.pa.allocation.post>[0]
            options?: Parameters<typeof client.v1.api.pa.allocation.post>[1]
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
    const mutationDefaults = getPostV1ApiPaAllocationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiPaAllperiodsMutationKey() {
  return ['v1', '/v1/api/pa/allperiods', 'POST'] as const
}

export function getPostV1ApiPaAllperiodsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.pa.allperiods.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.api.pa.allperiods.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.pa.allperiods.post>[0]
      options?: Parameters<typeof client.v1.api.pa.allperiods.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiPaAllperiodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.pa.allperiods.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiPaAllperiods<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.pa.allperiods.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.pa.allperiods.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.pa.allperiods.post>[0]
            options?: Parameters<typeof client.v1.api.pa.allperiods.post>[1]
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
    const mutationDefaults = getPostV1ApiPaAllperiodsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiPaPerformanceMutationKey() {
  return ['v1', '/v1/api/pa/performance', 'POST'] as const
}

export function getPostV1ApiPaPerformanceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.pa.performance.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.api.pa.performance.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.pa.performance.post>[0]
      options?: Parameters<typeof client.v1.api.pa.performance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiPaPerformanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.pa.performance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiPaPerformance<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.pa.performance.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.pa.performance.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.pa.performance.post>[0]
            options?: Parameters<typeof client.v1.api.pa.performance.post>[1]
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
    const mutationDefaults = getPostV1ApiPaPerformanceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiPaTransactionsMutationKey() {
  return ['v1', '/v1/api/pa/transactions', 'POST'] as const
}

export function getPostV1ApiPaTransactionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.pa.transactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.pa.transactions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.api.pa.transactions.post>[0]
      options?: Parameters<typeof client.v1.api.pa.transactions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiPaTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.pa.transactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiPaTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.pa.transactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.pa.transactions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.api.pa.transactions.post>[0]
            options?: Parameters<typeof client.v1.api.pa.transactions.post>[1]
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
    const mutationDefaults = getPostV1ApiPaTransactionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ApiPortfolioAccountIdPositionsInvalidateMutationKey() {
  return ['v1', '/v1/api/portfolio/{accountId}/positions/invalidate', 'POST'] as const
}

export function getPostV1ApiPortfolioAccountIdPositionsInvalidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']['invalidate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.api.portfolio>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']['invalidate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v1.api.portfolio>['positions']['invalidate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.api.portfolio>['positions']['invalidate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiPortfolioAccountIdPositionsInvalidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api
        .portfolio(params)
        .positions.invalidate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiPortfolioAccountIdPositionsInvalidate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']['invalidate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.api.portfolio>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.api.portfolio>['positions']['invalidate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.api.portfolio>['positions']['invalidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.api.portfolio>['positions']['invalidate']['post']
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
    const mutationDefaults = getPostV1ApiPortfolioAccountIdPositionsInvalidateMutationOptions<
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

export function getPostV1ApiTickleMutationKey() {
  return ['v1', '/v1/api/tickle', 'POST'] as const
}

export function getPostV1ApiTickleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.tickle.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.api.tickle.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.api.tickle.post>[0]
      options?: Parameters<typeof client.v1.api.tickle.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiTickleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.tickle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ApiTickle<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.tickle.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.api.tickle.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.api.tickle.post>[0]
            options?: Parameters<typeof client.v1.api.tickle.post>[1]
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
    const mutationDefaults = getPostV1ApiTickleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGwApiV1AccountsAccountIdStatusQueryKey(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
) {
  return ['gw', '/gw/api/v1/accounts/{accountId}/status', params] as const
}

export function getGwApiV1AccountsAccountIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1AccountsAccountIdStatusQueryKey>
  >({
    queryKey: getGwApiV1AccountsAccountIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1
        .accounts(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1AccountsAccountIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1AccountsAccountIdStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['status']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGwApiV1AccountsAccountIdStatusQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchGwApiV1AccountsAccountIdStatusMutationKey() {
  return ['gw', '/gw/api/v1/accounts/{accountId}/status', 'PATCH'] as const
}

export function getPatchGwApiV1AccountsAccountIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.gw.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['status']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['status']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGwApiV1AccountsAccountIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1.accounts(params).status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchGwApiV1AccountsAccountIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['status']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['status']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['status']['patch']>[1]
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
    const mutationDefaults = getPatchGwApiV1AccountsAccountIdStatusMutationOptions<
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

export function getGwApiV1RequestsRequestIdStatusQueryKey(
  params: Parameters<typeof client.gw.api.v1.requests>[0],
  options: Parameters<ReturnType<typeof client.gw.api.v1.requests>['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/requests/{requestId}/status', params, keyArgs] as const
}

export function getGwApiV1RequestsRequestIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.requests>[0],
  options: Parameters<ReturnType<typeof client.gw.api.v1.requests>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1RequestsRequestIdStatusQueryKey>
  >({
    queryKey: getGwApiV1RequestsRequestIdStatusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1
        .requests(params)
        .status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1RequestsRequestIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gw.api.v1.requests>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1RequestsRequestIdStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.gw.api.v1.requests>['status']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGwApiV1RequestsRequestIdStatusQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchGwApiV1RequestsRequestIdStatusMutationKey() {
  return ['gw', '/gw/api/v1/requests/{requestId}/status', 'PATCH'] as const
}

export function getPatchGwApiV1RequestsRequestIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.gw.api.v1.requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gw.api.v1.requests>['status']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.gw.api.v1.requests>['status']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGwApiV1RequestsRequestIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gw.api.v1.requests(params).status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchGwApiV1RequestsRequestIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.gw.api.v1.requests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.requests>['status']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.gw.api.v1.requests>['status']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.gw.api.v1.requests>['status']['patch']>[1]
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
    const mutationDefaults = getPatchGwApiV1RequestsRequestIdStatusMutationOptions<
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

export function getGwApiV1AccountsLoginMessagesQueryKey(
  options: Parameters<(typeof client.gw.api.v1.accounts)['login-messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/accounts/login-messages', keyArgs] as const
}

export function getGwApiV1AccountsLoginMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1.accounts)['login-messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1.accounts)['login-messages']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.gw.api.v1.accounts)['login-messages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1.accounts)['login-messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1AccountsLoginMessagesQueryKey>
  >({
    queryKey: getGwApiV1AccountsLoginMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1.accounts['login-messages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1AccountsLoginMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1.accounts)['login-messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1.accounts)['login-messages']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1.accounts)['login-messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1AccountsLoginMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.gw.api.v1.accounts)['login-messages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGwApiV1AccountsLoginMessagesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGwApiV1AccountsStatusQueryKey(
  options: Parameters<typeof client.gw.api.v1.accounts.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/accounts/status', keyArgs] as const
}

export function getGwApiV1AccountsStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.accounts.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.accounts.status.get>>['error'], null>,
>(options: Parameters<typeof client.gw.api.v1.accounts.status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.accounts.status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1AccountsStatusQueryKey>
  >({
    queryKey: getGwApiV1AccountsStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1.accounts.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1AccountsStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.accounts.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.accounts.status.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.accounts.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1AccountsStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gw.api.v1.accounts.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGwApiV1AccountsStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGwApiV1AccountsAccountIdDetailsQueryKey(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
) {
  return ['gw', '/gw/api/v1/accounts/{accountId}/details', params] as const
}

export function getGwApiV1AccountsAccountIdDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['details']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['details']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1AccountsAccountIdDetailsQueryKey>
  >({
    queryKey: getGwApiV1AccountsAccountIdDetailsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1
        .accounts(params)
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1AccountsAccountIdDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['details']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['details']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1AccountsAccountIdDetailsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['details']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGwApiV1AccountsAccountIdDetailsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGwApiV1AccountsAccountIdKycQueryKey(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
) {
  return ['gw', '/gw/api/v1/accounts/{accountId}/kyc', params] as const
}

export function getGwApiV1AccountsAccountIdKycQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['kyc']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['kyc']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['kyc']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['kyc']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1AccountsAccountIdKycQueryKey>
  >({
    queryKey: getGwApiV1AccountsAccountIdKycQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1
        .accounts(params)
        .kyc.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1AccountsAccountIdKyc<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['kyc']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['kyc']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['kyc']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1AccountsAccountIdKycQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['kyc']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGwApiV1AccountsAccountIdKycQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGwApiV1AccountsAccountIdLoginMessagesQueryKey(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['login-messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/accounts/{accountId}/login-messages', params, keyArgs] as const
}

export function getGwApiV1AccountsAccountIdLoginMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['login-messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['login-messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['login-messages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['login-messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1AccountsAccountIdLoginMessagesQueryKey>
  >({
    queryKey: getGwApiV1AccountsAccountIdLoginMessagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1
        .accounts(params)
        ['login-messages'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1AccountsAccountIdLoginMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['login-messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['login-messages']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gw.api.v1.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gw.api.v1.accounts>['login-messages']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1AccountsAccountIdLoginMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gw.api.v1.accounts>['login-messages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGwApiV1AccountsAccountIdLoginMessagesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getGwApiV1ClientInstructionsClientInstructionIdQueryKey(
  params: Parameters<(typeof client.gw.api.v1)['client-instructions']>[0],
) {
  return ['gw', '/gw/api/v1/client-instructions/{clientInstructionId}', params] as const
}

export function getGwApiV1ClientInstructionsClientInstructionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['client-instructions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gw.api.v1)['client-instructions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gw.api.v1)['client-instructions']>[0],
  options?: Parameters<ReturnType<(typeof client.gw.api.v1)['client-instructions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['client-instructions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1ClientInstructionsClientInstructionIdQueryKey>
  >({
    queryKey: getGwApiV1ClientInstructionsClientInstructionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1['client-instructions'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1ClientInstructionsClientInstructionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['client-instructions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gw.api.v1)['client-instructions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.gw.api.v1)['client-instructions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.gw.api.v1)['client-instructions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1ClientInstructionsClientInstructionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.gw.api.v1)['client-instructions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGwApiV1ClientInstructionsClientInstructionIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getGwApiV1EchoHttpsQueryKey() {
  return ['gw', '/gw/api/v1/echo/https'] as const
}

export function getGwApiV1EchoHttpsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.echo.https.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.echo.https.get>>['error'], null>,
>(options?: Parameters<typeof client.gw.api.v1.echo.https.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gw.api.v1.echo.https.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1EchoHttpsQueryKey>
  >({
    queryKey: getGwApiV1EchoHttpsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1.echo.https.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1EchoHttps<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.echo.https.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.echo.https.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.echo.https.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1EchoHttpsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gw.api.v1.echo.https.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGwApiV1EchoHttpsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGwApiV1EnumerationsComplexAssetTransferQueryKey(
  options: Parameters<(typeof client.gw.api.v1.enumerations)['complex-asset-transfer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/enumerations/complex-asset-transfer', keyArgs] as const
}

export function getGwApiV1EnumerationsComplexAssetTransferQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1.enumerations)['complex-asset-transfer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1.enumerations)['complex-asset-transfer']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.gw.api.v1.enumerations)['complex-asset-transfer']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1.enumerations)['complex-asset-transfer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1EnumerationsComplexAssetTransferQueryKey>
  >({
    queryKey: getGwApiV1EnumerationsComplexAssetTransferQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1.enumerations['complex-asset-transfer'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1EnumerationsComplexAssetTransfer<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1.enumerations)['complex-asset-transfer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1.enumerations)['complex-asset-transfer']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.gw.api.v1.enumerations)['complex-asset-transfer']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1EnumerationsComplexAssetTransferQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.gw.api.v1.enumerations)['complex-asset-transfer']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGwApiV1EnumerationsComplexAssetTransferQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGwApiV1EnumerationsEnumerationTypeQueryKey(
  params: Parameters<typeof client.gw.api.v1.enumerations>[0],
  options?: Parameters<ReturnType<typeof client.gw.api.v1.enumerations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/enumerations/{enumerationType}', params, keyArgs] as const
}

export function getGwApiV1EnumerationsEnumerationTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.enumerations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.enumerations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.enumerations>[0],
  options?: Parameters<ReturnType<typeof client.gw.api.v1.enumerations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.enumerations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1EnumerationsEnumerationTypeQueryKey>
  >({
    queryKey: getGwApiV1EnumerationsEnumerationTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1
        .enumerations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1EnumerationsEnumerationType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.enumerations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.enumerations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gw.api.v1.enumerations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.enumerations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1EnumerationsEnumerationTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gw.api.v1.enumerations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGwApiV1EnumerationsEnumerationTypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGwApiV1FormsQueryKey(
  options?: Parameters<typeof client.gw.api.v1.forms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/forms', keyArgs] as const
}

export function getGwApiV1FormsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gw.api.v1.forms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.forms.get>>['error'], null>,
>(options?: Parameters<typeof client.gw.api.v1.forms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gw.api.v1.forms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1FormsQueryKey>
  >({
    queryKey: getGwApiV1FormsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1.forms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1Forms<
  TData = Extract<Awaited<ReturnType<typeof client.gw.api.v1.forms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.forms.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gw.api.v1.forms.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1FormsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gw.api.v1.forms.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGwApiV1FormsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGwApiV1FormsRequiredFormsQueryKey(
  options: Parameters<(typeof client.gw.api.v1.forms)['required-forms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/forms/required-forms', keyArgs] as const
}

export function getGwApiV1FormsRequiredFormsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1.forms)['required-forms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1.forms)['required-forms']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.gw.api.v1.forms)['required-forms']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1.forms)['required-forms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1FormsRequiredFormsQueryKey>
  >({
    queryKey: getGwApiV1FormsRequiredFormsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1.forms['required-forms'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1FormsRequiredForms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1.forms)['required-forms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1.forms)['required-forms']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1.forms)['required-forms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1FormsRequiredFormsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.gw.api.v1.forms)['required-forms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGwApiV1FormsRequiredFormsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGwApiV1InstructionSetsInstructionSetIdQueryKey(
  params: Parameters<(typeof client.gw.api.v1)['instruction-sets']>[0],
) {
  return ['gw', '/gw/api/v1/instruction-sets/{instructionSetId}', params] as const
}

export function getGwApiV1InstructionSetsInstructionSetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['instruction-sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['instruction-sets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gw.api.v1)['instruction-sets']>[0],
  options?: Parameters<ReturnType<(typeof client.gw.api.v1)['instruction-sets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['instruction-sets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1InstructionSetsInstructionSetIdQueryKey>
  >({
    queryKey: getGwApiV1InstructionSetsInstructionSetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1['instruction-sets'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1InstructionSetsInstructionSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['instruction-sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['instruction-sets']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.gw.api.v1)['instruction-sets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['instruction-sets']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1InstructionSetsInstructionSetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.gw.api.v1)['instruction-sets']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGwApiV1InstructionSetsInstructionSetIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getGwApiV1InstructionsInstructionIdQueryKey(
  params: Parameters<typeof client.gw.api.v1.instructions>[0],
) {
  return ['gw', '/gw/api/v1/instructions/{instructionId}', params] as const
}

export function getGwApiV1InstructionsInstructionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.instructions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.instructions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.instructions>[0],
  options?: Parameters<ReturnType<typeof client.gw.api.v1.instructions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.instructions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1InstructionsInstructionIdQueryKey>
  >({
    queryKey: getGwApiV1InstructionsInstructionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1
        .instructions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1InstructionsInstructionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.instructions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.instructions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gw.api.v1.instructions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.instructions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1InstructionsInstructionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gw.api.v1.instructions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGwApiV1InstructionsInstructionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGwApiV1ParticipatingBanksQueryKey(
  options: Parameters<(typeof client.gw.api.v1)['participating-banks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/participating-banks', keyArgs] as const
}

export function getGwApiV1ParticipatingBanksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1)['participating-banks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['participating-banks']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.gw.api.v1)['participating-banks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['participating-banks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1ParticipatingBanksQueryKey>
  >({
    queryKey: getGwApiV1ParticipatingBanksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1['participating-banks'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1ParticipatingBanks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1)['participating-banks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['participating-banks']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['participating-banks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1ParticipatingBanksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.gw.api.v1)['participating-banks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGwApiV1ParticipatingBanksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGwApiV1RequestsQueryKey(
  options: Parameters<typeof client.gw.api.v1.requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/requests', keyArgs] as const
}

export function getGwApiV1RequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.requests.get>>['error'], null>,
>(options: Parameters<typeof client.gw.api.v1.requests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gw.api.v1.requests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1RequestsQueryKey>
  >({
    queryKey: getGwApiV1RequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1.requests.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1Requests<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gw.api.v1.requests.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.requests.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1RequestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gw.api.v1.requests.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGwApiV1RequestsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGwApiV1RestrictionsAccountQueryKey(
  options: Parameters<typeof client.gw.api.v1.restrictions.account.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/restrictions/account', keyArgs] as const
}

export function getGwApiV1RestrictionsAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.account.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.gw.api.v1.restrictions.account.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.account.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1RestrictionsAccountQueryKey>
  >({
    queryKey: getGwApiV1RestrictionsAccountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1.restrictions.account.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1RestrictionsAccount<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.account.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.restrictions.account.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1RestrictionsAccountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gw.api.v1.restrictions.account.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGwApiV1RestrictionsAccountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGwApiV1RestrictionsIdsQueryKey(
  options: Parameters<typeof client.gw.api.v1.restrictions.ids.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/restrictions/ids', keyArgs] as const
}

export function getGwApiV1RestrictionsIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.ids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.ids.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.gw.api.v1.restrictions.ids.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.ids.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1RestrictionsIdsQueryKey>
  >({
    queryKey: getGwApiV1RestrictionsIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1.restrictions.ids.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1RestrictionsIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.ids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.ids.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.restrictions.ids.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1RestrictionsIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gw.api.v1.restrictions.ids.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGwApiV1RestrictionsIdsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGwApiV1RestrictionsListQueryKey(
  options: Parameters<typeof client.gw.api.v1.restrictions.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/restrictions/list', keyArgs] as const
}

export function getGwApiV1RestrictionsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.list.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.gw.api.v1.restrictions.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1RestrictionsListQueryKey>
  >({
    queryKey: getGwApiV1RestrictionsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1.restrictions.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1RestrictionsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.list.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.restrictions.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1RestrictionsListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gw.api.v1.restrictions.list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGwApiV1RestrictionsListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGwApiV1RestrictionsListsIdsQueryKey(
  options: Parameters<typeof client.gw.api.v1.restrictions.lists.ids.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/restrictions/lists/ids', keyArgs] as const
}

export function getGwApiV1RestrictionsListsIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.lists.ids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.lists.ids.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.gw.api.v1.restrictions.lists.ids.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.lists.ids.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1RestrictionsListsIdsQueryKey>
  >({
    queryKey: getGwApiV1RestrictionsListsIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1.restrictions.lists.ids.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1RestrictionsListsIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.lists.ids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.lists.ids.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.restrictions.lists.ids.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1RestrictionsListsIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gw.api.v1.restrictions.lists.ids.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGwApiV1RestrictionsListsIdsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGwApiV1RestrictionsRestrictionQueryKey(
  options: Parameters<typeof client.gw.api.v1.restrictions.restriction.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/restrictions/restriction', keyArgs] as const
}

export function getGwApiV1RestrictionsRestrictionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.restriction.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.restriction.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.gw.api.v1.restrictions.restriction.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.restriction.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1RestrictionsRestrictionQueryKey>
  >({
    queryKey: getGwApiV1RestrictionsRestrictionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1.restrictions.restriction.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1RestrictionsRestriction<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.restriction.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.restriction.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.restrictions.restriction.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1RestrictionsRestrictionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gw.api.v1.restrictions.restriction.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGwApiV1RestrictionsRestrictionQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGwApiV1RestrictionsRestrictionScopeQueryKey(
  options: Parameters<(typeof client.gw.api.v1.restrictions)['restriction-scope']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/restrictions/restriction-scope', keyArgs] as const
}

export function getGwApiV1RestrictionsRestrictionScopeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1.restrictions)['restriction-scope']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1.restrictions)['restriction-scope']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.gw.api.v1.restrictions)['restriction-scope']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1.restrictions)['restriction-scope']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1RestrictionsRestrictionScopeQueryKey>
  >({
    queryKey: getGwApiV1RestrictionsRestrictionScopeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1.restrictions['restriction-scope'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1RestrictionsRestrictionScope<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1.restrictions)['restriction-scope']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1.restrictions)['restriction-scope']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1.restrictions)['restriction-scope']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1RestrictionsRestrictionScopeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.gw.api.v1.restrictions)['restriction-scope']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGwApiV1RestrictionsRestrictionScopeQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGwApiV1RestrictionsUserQueryKey(
  options: Parameters<typeof client.gw.api.v1.restrictions.user.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/restrictions/user', keyArgs] as const
}

export function getGwApiV1RestrictionsUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.user.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.user.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.gw.api.v1.restrictions.user.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.restrictions.user.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1RestrictionsUserQueryKey>
  >({
    queryKey: getGwApiV1RestrictionsUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1.restrictions.user.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1RestrictionsUser<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.user.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.restrictions.user.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.restrictions.user.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1RestrictionsUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gw.api.v1.restrictions.user.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGwApiV1RestrictionsUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGwApiV1StatementsAvailableQueryKey(
  options: Parameters<typeof client.gw.api.v1.statements.available.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/statements/available', keyArgs] as const
}

export function getGwApiV1StatementsAvailableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.statements.available.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.statements.available.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.gw.api.v1.statements.available.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.gw.api.v1.statements.available.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1StatementsAvailableQueryKey>
  >({
    queryKey: getGwApiV1StatementsAvailableQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1.statements.available.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1StatementsAvailable<
  TData = Extract<
    Awaited<ReturnType<typeof client.gw.api.v1.statements.available.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gw.api.v1.statements.available.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gw.api.v1.statements.available.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1StatementsAvailableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gw.api.v1.statements.available.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGwApiV1StatementsAvailableQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGwApiV1TaxDocumentsAvailableQueryKey(
  options: Parameters<(typeof client.gw.api.v1)['tax-documents']['available']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/tax-documents/available', keyArgs] as const
}

export function getGwApiV1TaxDocumentsAvailableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['available']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['available']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.gw.api.v1)['tax-documents']['available']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['available']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1TaxDocumentsAvailableQueryKey>
  >({
    queryKey: getGwApiV1TaxDocumentsAvailableQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1['tax-documents'].available.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1TaxDocumentsAvailable<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['available']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['available']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['tax-documents']['available']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1TaxDocumentsAvailableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.gw.api.v1)['tax-documents']['available']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGwApiV1TaxDocumentsAvailableQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGwApiV1TaxVouchersActiveCountriesQueryKey() {
  return ['gw', '/gw/api/v1/tax-vouchers/active-countries'] as const
}

export function getGwApiV1TaxVouchersActiveCountriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['active-countries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['active-countries']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['active-countries']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['active-countries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1TaxVouchersActiveCountriesQueryKey>
  >({
    queryKey: getGwApiV1TaxVouchersActiveCountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1['tax-vouchers']['active-countries'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1TaxVouchersActiveCountries<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['active-countries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['active-countries']['get']>
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['active-countries']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1TaxVouchersActiveCountriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['active-countries']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGwApiV1TaxVouchersActiveCountriesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGwApiV1TaxVouchersDividendsQueryKey(
  options: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['dividends']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/tax-vouchers/dividends', keyArgs] as const
}

export function getGwApiV1TaxVouchersDividendsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['dividends']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['dividends']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['dividends']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['dividends']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1TaxVouchersDividendsQueryKey>
  >({
    queryKey: getGwApiV1TaxVouchersDividendsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1['tax-vouchers'].dividends.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1TaxVouchersDividends<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['dividends']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['dividends']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['dividends']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1TaxVouchersDividendsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['dividends']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGwApiV1TaxVouchersDividendsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGwApiV1TaxVouchersYearsQueryKey() {
  return ['gw', '/gw/api/v1/tax-vouchers/years'] as const
}

export function getGwApiV1TaxVouchersYearsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['years']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['years']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['years']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1TaxVouchersYearsQueryKey>
  >({
    queryKey: getGwApiV1TaxVouchersYearsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1['tax-vouchers'].years.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1TaxVouchersYears<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['years']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']['years']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1TaxVouchersYearsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.gw.api.v1)['tax-vouchers']['years']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGwApiV1TaxVouchersYearsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGwApiV1TaxVouchersRequestIdDownloadQueryKey(
  params: Parameters<(typeof client.gw.api.v1)['tax-vouchers']>[0],
) {
  return ['gw', '/gw/api/v1/tax-vouchers/{requestId}/download', params] as const
}

export function getGwApiV1TaxVouchersRequestIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gw.api.v1)['tax-vouchers']>[0],
  options?: Parameters<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1TaxVouchersRequestIdDownloadQueryKey>
  >({
    queryKey: getGwApiV1TaxVouchersRequestIdDownloadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1['tax-vouchers'](params).download.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1TaxVouchersRequestIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.gw.api.v1)['tax-vouchers']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['download']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1TaxVouchersRequestIdDownloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['download']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGwApiV1TaxVouchersRequestIdDownloadQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGwApiV1TaxVouchersRequestIdStateQueryKey(
  params: Parameters<(typeof client.gw.api.v1)['tax-vouchers']>[0],
) {
  return ['gw', '/gw/api/v1/tax-vouchers/{requestId}/state', params] as const
}

export function getGwApiV1TaxVouchersRequestIdStateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['state']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gw.api.v1)['tax-vouchers']>[0],
  options?: Parameters<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['state']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['state']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1TaxVouchersRequestIdStateQueryKey>
  >({
    queryKey: getGwApiV1TaxVouchersRequestIdStateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1['tax-vouchers'](params).state.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1TaxVouchersRequestIdState<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['state']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.gw.api.v1)['tax-vouchers']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['state']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1TaxVouchersRequestIdStateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.gw.api.v1)['tax-vouchers']>['state']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGwApiV1TaxVouchersRequestIdStateQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGwApiV1TradeConfirmationsAvailableQueryKey(
  options: Parameters<(typeof client.gw.api.v1)['trade-confirmations']['available']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gw', '/gw/api/v1/trade-confirmations/available', keyArgs] as const
}

export function getGwApiV1TradeConfirmationsAvailableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['available']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['available']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.gw.api.v1)['trade-confirmations']['available']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['available']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1TradeConfirmationsAvailableQueryKey>
  >({
    queryKey: getGwApiV1TradeConfirmationsAvailableQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1['trade-confirmations'].available.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1TradeConfirmationsAvailable<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['available']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['available']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.gw.api.v1)['trade-confirmations']['available']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1TradeConfirmationsAvailableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.gw.api.v1)['trade-confirmations']['available']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGwApiV1TradeConfirmationsAvailableQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGwApiV1ValidationsUsernamesUsernameQueryKey(
  params: Parameters<typeof client.gw.api.v1.validations.usernames>[0],
) {
  return ['gw', '/gw/api/v1/validations/usernames/{username}', params] as const
}

export function getGwApiV1ValidationsUsernamesUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.validations.usernames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.validations.usernames>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gw.api.v1.validations.usernames>[0],
  options?: Parameters<ReturnType<typeof client.gw.api.v1.validations.usernames>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.validations.usernames>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGwApiV1ValidationsUsernamesUsernameQueryKey>
  >({
    queryKey: getGwApiV1ValidationsUsernamesUsernameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gw.api.v1.validations
        .usernames(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGwApiV1ValidationsUsernamesUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.validations.usernames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.validations.usernames>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gw.api.v1.validations.usernames>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gw.api.v1.validations.usernames>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGwApiV1ValidationsUsernamesUsernameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gw.api.v1.validations.usernames>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGwApiV1ValidationsUsernamesUsernameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiAceswsAccountIdSignaturesAndOwnersQueryKey(
  params: Parameters<typeof client.v1.api.acesws>[0],
) {
  return ['v1', '/v1/api/acesws/{accountId}/signatures-and-owners', params] as const
}

export function getV1ApiAceswsAccountIdSignaturesAndOwnersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.acesws>['signatures-and-owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.acesws>['signatures-and-owners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.acesws>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.acesws>['signatures-and-owners']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.acesws>['signatures-and-owners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiAceswsAccountIdSignaturesAndOwnersQueryKey>
  >({
    queryKey: getV1ApiAceswsAccountIdSignaturesAndOwnersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api
        .acesws(params)
        ['signatures-and-owners'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiAceswsAccountIdSignaturesAndOwners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.acesws>['signatures-and-owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.acesws>['signatures-and-owners']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.acesws>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.api.acesws>['signatures-and-owners']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiAceswsAccountIdSignaturesAndOwnersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.api.acesws>['signatures-and-owners']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiAceswsAccountIdSignaturesAndOwnersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiContractTradingScheduleQueryKey(
  options: Parameters<(typeof client.v1.api.contract)['trading-schedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/contract/trading-schedule', keyArgs] as const
}

export function getV1ApiContractTradingScheduleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.api.contract)['trading-schedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.contract)['trading-schedule']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v1.api.contract)['trading-schedule']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.contract)['trading-schedule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiContractTradingScheduleQueryKey>
  >({
    queryKey: getV1ApiContractTradingScheduleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.contract['trading-schedule'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiContractTradingSchedule<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.api.contract)['trading-schedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.contract)['trading-schedule']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.api.contract)['trading-schedule']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiContractTradingScheduleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.api.contract)['trading-schedule']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1ApiContractTradingScheduleQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiForecastCategoryTreeQueryKey() {
  return ['v1', '/v1/api/forecast/category/tree'] as const
}

export function getV1ApiForecastCategoryTreeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.forecast.category.tree.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.category.tree.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.api.forecast.category.tree.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.forecast.category.tree.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiForecastCategoryTreeQueryKey>
  >({
    queryKey: getV1ApiForecastCategoryTreeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.forecast.category.tree.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiForecastCategoryTree<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.forecast.category.tree.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.category.tree.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.forecast.category.tree.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiForecastCategoryTreeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.forecast.category.tree.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ApiForecastCategoryTreeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiForecastContractDetailsQueryKey(
  options: Parameters<typeof client.v1.api.forecast.contract.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/forecast/contract/details', keyArgs] as const
}

export function getV1ApiForecastContractDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.details.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.api.forecast.contract.details.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.forecast.contract.details.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiForecastContractDetailsQueryKey>
  >({
    queryKey: getV1ApiForecastContractDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.forecast.contract.details.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiForecastContractDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.details.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.forecast.contract.details.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiForecastContractDetailsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.api.forecast.contract.details.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1ApiForecastContractDetailsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiForecastContractMarketQueryKey(
  options: Parameters<typeof client.v1.api.forecast.contract.market.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/forecast/contract/market', keyArgs] as const
}

export function getV1ApiForecastContractMarketQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.market.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.market.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.api.forecast.contract.market.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.forecast.contract.market.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiForecastContractMarketQueryKey>
  >({
    queryKey: getV1ApiForecastContractMarketQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.forecast.contract.market.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiForecastContractMarket<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.market.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.market.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.forecast.contract.market.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiForecastContractMarketQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.api.forecast.contract.market.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1ApiForecastContractMarketQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiForecastContractRulesQueryKey(
  options: Parameters<typeof client.v1.api.forecast.contract.rules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/forecast/contract/rules', keyArgs] as const
}

export function getV1ApiForecastContractRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.rules.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.api.forecast.contract.rules.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.forecast.contract.rules.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiForecastContractRulesQueryKey>
  >({
    queryKey: getV1ApiForecastContractRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.forecast.contract.rules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiForecastContractRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.rules.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.forecast.contract.rules.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiForecastContractRulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.api.forecast.contract.rules.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1ApiForecastContractRulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiForecastContractSchedulesQueryKey(
  options: Parameters<typeof client.v1.api.forecast.contract.schedules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/forecast/contract/schedules', keyArgs] as const
}

export function getV1ApiForecastContractSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.schedules.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.api.forecast.contract.schedules.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.forecast.contract.schedules.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiForecastContractSchedulesQueryKey>
  >({
    queryKey: getV1ApiForecastContractSchedulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.forecast.contract.schedules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiForecastContractSchedules<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.forecast.contract.schedules.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.forecast.contract.schedules.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiForecastContractSchedulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.api.forecast.contract.schedules.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1ApiForecastContractSchedulesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiFyiDeliveryoptionsQueryKey() {
  return ['v1', '/v1/api/fyi/deliveryoptions'] as const
}

export function getV1ApiFyiDeliveryoptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.api.fyi.deliveryoptions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiFyiDeliveryoptionsQueryKey>
  >({
    queryKey: getV1ApiFyiDeliveryoptionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.fyi.deliveryoptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiFyiDeliveryoptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiFyiDeliveryoptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.fyi.deliveryoptions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ApiFyiDeliveryoptionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiFyiDisclaimerTypecodeQueryKey(
  params: Parameters<typeof client.v1.api.fyi.disclaimer>[0],
) {
  return ['v1', '/v1/api/fyi/disclaimer/{typecode}', params] as const
}

export function getV1ApiFyiDisclaimerTypecodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.fyi.disclaimer>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.fyi.disclaimer>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiFyiDisclaimerTypecodeQueryKey>
  >({
    queryKey: getV1ApiFyiDisclaimerTypecodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.fyi
        .disclaimer(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiFyiDisclaimerTypecode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.fyi.disclaimer>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiFyiDisclaimerTypecodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.api.fyi.disclaimer>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiFyiDisclaimerTypecodeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutV1ApiFyiDisclaimerTypecodeMutationKey() {
  return ['v1', '/v1/api/fyi/disclaimer/{typecode}', 'PUT'] as const
}

export function getPutV1ApiFyiDisclaimerTypecodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.api.fyi.disclaimer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.api.fyi.disclaimer>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.api.fyi.disclaimer>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ApiFyiDisclaimerTypecodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fyi.disclaimer(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutV1ApiFyiDisclaimerTypecode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.api.fyi.disclaimer>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.disclaimer>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.api.fyi.disclaimer>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.api.fyi.disclaimer>['put']>[1]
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
    const mutationDefaults = getPutV1ApiFyiDisclaimerTypecodeMutationOptions<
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

export function getV1ApiFyiNotificationsQueryKey(
  options: Parameters<typeof client.v1.api.fyi.notifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/fyi/notifications', keyArgs] as const
}

export function getV1ApiFyiNotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.fyi.notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fyi.notifications.get>>['error'], null>,
>(options: Parameters<typeof client.v1.api.fyi.notifications.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.fyi.notifications.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiFyiNotificationsQueryKey>
  >({
    queryKey: getV1ApiFyiNotificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.fyi.notifications.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiFyiNotifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.fyi.notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fyi.notifications.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.fyi.notifications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiFyiNotificationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.api.fyi.notifications.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1ApiFyiNotificationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiFyiSettingsQueryKey() {
  return ['v1', '/v1/api/fyi/settings'] as const
}

export function getV1ApiFyiSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.fyi.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fyi.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.api.fyi.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.api.fyi.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiFyiSettingsQueryKey>
  >({
    queryKey: getV1ApiFyiSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.fyi.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiFyiSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.fyi.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fyi.settings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.fyi.settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiFyiSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.fyi.settings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ApiFyiSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiFyiUnreadnumberQueryKey() {
  return ['v1', '/v1/api/fyi/unreadnumber'] as const
}

export function getV1ApiFyiUnreadnumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.fyi.unreadnumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fyi.unreadnumber.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.api.fyi.unreadnumber.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.fyi.unreadnumber.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiFyiUnreadnumberQueryKey>
  >({
    queryKey: getV1ApiFyiUnreadnumberQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.fyi.unreadnumber.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiFyiUnreadnumber<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.fyi.unreadnumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.fyi.unreadnumber.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.fyi.unreadnumber.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiFyiUnreadnumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.fyi.unreadnumber.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ApiFyiUnreadnumberQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiIserverAccountAlertAlertIdQueryKey(
  params: Parameters<typeof client.v1.api.iserver.account.alert>[0],
  options: Parameters<ReturnType<typeof client.v1.api.iserver.account.alert>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/account/alert/{alertId}', params, keyArgs] as const
}

export function getV1ApiIserverAccountAlertAlertIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.alert>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.alert>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account.alert>[0],
  options: Parameters<ReturnType<typeof client.v1.api.iserver.account.alert>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.alert>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverAccountAlertAlertIdQueryKey>
  >({
    queryKey: getV1ApiIserverAccountAlertAlertIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.account
        .alert(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverAccountAlertAlertId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.alert>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.alert>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.iserver.account.alert>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.alert>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverAccountAlertAlertIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.api.iserver.account.alert>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1ApiIserverAccountAlertAlertIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverAccountAllocationAccountsQueryKey() {
  return ['v1', '/v1/api/iserver/account/allocation/accounts'] as const
}

export function getV1ApiIserverAccountAllocationAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.accounts.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.api.iserver.account.allocation.accounts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.accounts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverAccountAllocationAccountsQueryKey>
  >({
    queryKey: getV1ApiIserverAccountAllocationAccountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.account.allocation.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverAccountAllocationAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.accounts.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverAccountAllocationAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.iserver.account.allocation.accounts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiIserverAccountAllocationAccountsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverAccountAllocationModelsQueryKey() {
  return ['v1', '/v1/api/iserver/account/allocation/models'] as const
}

export function getV1ApiIserverAccountAllocationModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.models.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.api.iserver.account.allocation.models.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.models.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverAccountAllocationModelsQueryKey>
  >({
    queryKey: getV1ApiIserverAccountAllocationModelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.account.allocation.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverAccountAllocationModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.models.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.account.allocation.models.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverAccountAllocationModelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.iserver.account.allocation.models.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiIserverAccountAllocationModelsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverAccountMtaQueryKey() {
  return ['v1', '/v1/api/iserver/account/mta'] as const
}

export function getV1ApiIserverAccountMtaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.mta.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.mta.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.api.iserver.account.mta.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.mta.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverAccountMtaQueryKey>
  >({
    queryKey: getV1ApiIserverAccountMtaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.account.mta.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverAccountMta<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.mta.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.mta.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.account.mta.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverAccountMtaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.iserver.account.mta.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ApiIserverAccountMtaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiIserverAccountOrderStatusOrderIdQueryKey(
  params: Parameters<typeof client.v1.api.iserver.account.order.status>[0],
) {
  return ['v1', '/v1/api/iserver/account/order/status/{orderId}', params] as const
}

export function getV1ApiIserverAccountOrderStatusOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.order.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account.order.status>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account.order.status>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.iserver.account.order.status>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.order.status>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverAccountOrderStatusOrderIdQueryKey>
  >({
    queryKey: getV1ApiIserverAccountOrderStatusOrderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.account.order
        .status(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverAccountOrderStatusOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.order.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account.order.status>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.iserver.account.order.status>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.api.iserver.account.order.status>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverAccountOrderStatusOrderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.api.iserver.account.order.status>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiIserverAccountOrderStatusOrderIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverAccountOrdersQueryKey(
  options?: Parameters<typeof client.v1.api.iserver.account.orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/account/orders', keyArgs] as const
}

export function getV1ApiIserverAccountOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.orders.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.api.iserver.account.orders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.orders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverAccountOrdersQueryKey>
  >({
    queryKey: getV1ApiIserverAccountOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.account.orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverAccountOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.orders.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.account.orders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverAccountOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.iserver.account.orders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ApiIserverAccountOrdersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiIserverAccountPnlPartitionedQueryKey() {
  return ['v1', '/v1/api/iserver/account/pnl/partitioned'] as const
}

export function getV1ApiIserverAccountPnlPartitionedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.pnl.partitioned.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.pnl.partitioned.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.api.iserver.account.pnl.partitioned.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.pnl.partitioned.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverAccountPnlPartitionedQueryKey>
  >({
    queryKey: getV1ApiIserverAccountPnlPartitionedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.account.pnl.partitioned.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverAccountPnlPartitioned<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.pnl.partitioned.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.pnl.partitioned.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.account.pnl.partitioned.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverAccountPnlPartitionedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.iserver.account.pnl.partitioned.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiIserverAccountPnlPartitionedQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverAccountSearchSearchPatternQueryKey(
  params: Parameters<typeof client.v1.api.iserver.account.search>[0],
) {
  return ['v1', '/v1/api/iserver/account/search/{searchPattern}', params] as const
}

export function getV1ApiIserverAccountSearchSearchPatternQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account.search>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.iserver.account.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverAccountSearchSearchPatternQueryKey>
  >({
    queryKey: getV1ApiIserverAccountSearchSearchPatternQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.account
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverAccountSearchSearchPattern<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.search>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.iserver.account.search>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverAccountSearchSearchPatternQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.api.iserver.account.search>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiIserverAccountSearchSearchPatternQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverAccountTradesQueryKey(
  options?: Parameters<typeof client.v1.api.iserver.account.trades.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/account/trades', keyArgs] as const
}

export function getV1ApiIserverAccountTradesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.trades.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.trades.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.api.iserver.account.trades.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.account.trades.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverAccountTradesQueryKey>
  >({
    queryKey: getV1ApiIserverAccountTradesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.account.trades.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverAccountTrades<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.trades.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.account.trades.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.account.trades.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverAccountTradesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.iserver.account.trades.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ApiIserverAccountTradesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiIserverAccountAccountIdAlertsQueryKey(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
) {
  return ['v1', '/v1/api/iserver/account/{accountId}/alerts', params] as const
}

export function getV1ApiIserverAccountAccountIdAlertsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.iserver.account>['alerts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alerts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverAccountAccountIdAlertsQueryKey>
  >({
    queryKey: getV1ApiIserverAccountAccountIdAlertsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver
        .account(params)
        .alerts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverAccountAccountIdAlerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alerts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.iserver.account>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alerts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverAccountAccountIdAlertsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.api.iserver.account>['alerts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiIserverAccountAccountIdAlertsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverAccountAccountIdSummaryQueryKey(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
) {
  return ['v1', '/v1/api/iserver/account/{accountId}/summary', params] as const
}

export function getV1ApiIserverAccountAccountIdSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.iserver.account>['summary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverAccountAccountIdSummaryQueryKey>
  >({
    queryKey: getV1ApiIserverAccountAccountIdSummaryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver
        .account(params)
        .summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverAccountAccountIdSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.iserver.account>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverAccountAccountIdSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.api.iserver.account>['summary']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiIserverAccountAccountIdSummaryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverAccountAccountIdSummaryAvailableFundsQueryKey(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
) {
  return ['v1', '/v1/api/iserver/account/{accountId}/summary/available_funds', params] as const
}

export function getV1ApiIserverAccountAccountIdSummaryAvailableFundsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.api.iserver.account>['summary']['available_funds']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<typeof client.v1.api.iserver.account>['summary']['available_funds']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.api.iserver.account>['summary']['available_funds']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverAccountAccountIdSummaryAvailableFundsQueryKey>
  >({
    queryKey: getV1ApiIserverAccountAccountIdSummaryAvailableFundsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver
        .account(params)
        .summary.available_funds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverAccountAccountIdSummaryAvailableFunds<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.api.iserver.account>['summary']['available_funds']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.api.iserver.account>['summary']['available_funds']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.iserver.account>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.api.iserver.account
                >['summary']['available_funds']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverAccountAccountIdSummaryAvailableFundsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.api.iserver.account>['summary']['available_funds']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiIserverAccountAccountIdSummaryAvailableFundsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverAccountAccountIdSummaryBalancesQueryKey(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
) {
  return ['v1', '/v1/api/iserver/account/{accountId}/summary/balances', params] as const
}

export function getV1ApiIserverAccountAccountIdSummaryBalancesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['balances']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['balances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.api.iserver.account>['summary']['balances']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['balances']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverAccountAccountIdSummaryBalancesQueryKey>
  >({
    queryKey: getV1ApiIserverAccountAccountIdSummaryBalancesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver
        .account(params)
        .summary.balances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverAccountAccountIdSummaryBalances<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['balances']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['balances']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.iserver.account>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.api.iserver.account>['summary']['balances']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverAccountAccountIdSummaryBalancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.api.iserver.account>['summary']['balances']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiIserverAccountAccountIdSummaryBalancesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverAccountAccountIdSummaryMarginsQueryKey(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
) {
  return ['v1', '/v1/api/iserver/account/{accountId}/summary/margins', params] as const
}

export function getV1ApiIserverAccountAccountIdSummaryMarginsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['margins']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['margins']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.api.iserver.account>['summary']['margins']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['margins']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverAccountAccountIdSummaryMarginsQueryKey>
  >({
    queryKey: getV1ApiIserverAccountAccountIdSummaryMarginsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver
        .account(params)
        .summary.margins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverAccountAccountIdSummaryMargins<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['margins']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['margins']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.iserver.account>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.api.iserver.account>['summary']['margins']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverAccountAccountIdSummaryMarginsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.api.iserver.account>['summary']['margins']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiIserverAccountAccountIdSummaryMarginsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverAccountAccountIdSummaryMarketValueQueryKey(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
) {
  return ['v1', '/v1/api/iserver/account/{accountId}/summary/market_value', params] as const
}

export function getV1ApiIserverAccountAccountIdSummaryMarketValueQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['market_value']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['market_value']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.api.iserver.account>['summary']['market_value']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.api.iserver.account>['summary']['market_value']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverAccountAccountIdSummaryMarketValueQueryKey>
  >({
    queryKey: getV1ApiIserverAccountAccountIdSummaryMarketValueQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver
        .account(params)
        .summary.market_value.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverAccountAccountIdSummaryMarketValue<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['market_value']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.account>['summary']['market_value']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.iserver.account>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.api.iserver.account>['summary']['market_value']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverAccountAccountIdSummaryMarketValueQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.api.iserver.account>['summary']['market_value']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiIserverAccountAccountIdSummaryMarketValueQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverAccountsQueryKey() {
  return ['v1', '/v1/api/iserver/accounts'] as const
}

export function getV1ApiIserverAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.iserver.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.api.iserver.accounts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.accounts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverAccountsQueryKey>
  >({
    queryKey: getV1ApiIserverAccountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.iserver.accounts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.iserver.accounts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ApiIserverAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiIserverContractConidAlgosQueryKey(
  params: Parameters<typeof client.v1.api.iserver.contract>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.iserver.contract>['algos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/contract/{conid}/algos', params, keyArgs] as const
}

export function getV1ApiIserverContractConidAlgosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['algos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['algos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.contract>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.iserver.contract>['algos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['algos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverContractConidAlgosQueryKey>
  >({
    queryKey: getV1ApiIserverContractConidAlgosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver
        .contract(params)
        .algos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverContractConidAlgos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['algos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['algos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.iserver.contract>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['algos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverContractConidAlgosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.api.iserver.contract>['algos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiIserverContractConidAlgosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverContractConidInfoQueryKey(
  params: Parameters<typeof client.v1.api.iserver.contract>[0],
) {
  return ['v1', '/v1/api/iserver/contract/{conid}/info', params] as const
}

export function getV1ApiIserverContractConidInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.contract>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.iserver.contract>['info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverContractConidInfoQueryKey>
  >({
    queryKey: getV1ApiIserverContractConidInfoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver
        .contract(params)
        .info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverContractConidInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.iserver.contract>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverContractConidInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.api.iserver.contract>['info']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiIserverContractConidInfoQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverContractConidInfoAndRulesQueryKey(
  params: Parameters<typeof client.v1.api.iserver.contract>[0],
) {
  return ['v1', '/v1/api/iserver/contract/{conid}/info-and-rules', params] as const
}

export function getV1ApiIserverContractConidInfoAndRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info-and-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info-and-rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.iserver.contract>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.api.iserver.contract>['info-and-rules']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info-and-rules']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverContractConidInfoAndRulesQueryKey>
  >({
    queryKey: getV1ApiIserverContractConidInfoAndRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver
        .contract(params)
        ['info-and-rules'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverContractConidInfoAndRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info-and-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info-and-rules']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.iserver.contract>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.api.iserver.contract>['info-and-rules']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverContractConidInfoAndRulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.api.iserver.contract>['info-and-rules']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiIserverContractConidInfoAndRulesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverCurrencyPairsQueryKey(
  options: Parameters<typeof client.v1.api.iserver.currency.pairs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/currency/pairs', keyArgs] as const
}

export function getV1ApiIserverCurrencyPairsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.currency.pairs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.currency.pairs.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.api.iserver.currency.pairs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.currency.pairs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverCurrencyPairsQueryKey>
  >({
    queryKey: getV1ApiIserverCurrencyPairsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.currency.pairs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverCurrencyPairs<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.currency.pairs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.currency.pairs.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.currency.pairs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverCurrencyPairsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.api.iserver.currency.pairs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1ApiIserverCurrencyPairsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiIserverExchangerateQueryKey(
  options: Parameters<typeof client.v1.api.iserver.exchangerate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/exchangerate', keyArgs] as const
}

export function getV1ApiIserverExchangerateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.exchangerate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.exchangerate.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.api.iserver.exchangerate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.exchangerate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverExchangerateQueryKey>
  >({
    queryKey: getV1ApiIserverExchangerateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.exchangerate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverExchangerate<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.exchangerate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.exchangerate.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.exchangerate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverExchangerateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.api.iserver.exchangerate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1ApiIserverExchangerateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiIserverMarketdataHistoryQueryKey(
  options: Parameters<typeof client.v1.api.iserver.marketdata.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/marketdata/history', keyArgs] as const
}

export function getV1ApiIserverMarketdataHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.history.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.api.iserver.marketdata.history.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.history.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverMarketdataHistoryQueryKey>
  >({
    queryKey: getV1ApiIserverMarketdataHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.marketdata.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverMarketdataHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.history.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.history.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverMarketdataHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.api.iserver.marketdata.history.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1ApiIserverMarketdataHistoryQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverMarketdataSnapshotQueryKey(
  options: Parameters<typeof client.v1.api.iserver.marketdata.snapshot.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/marketdata/snapshot', keyArgs] as const
}

export function getV1ApiIserverMarketdataSnapshotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.snapshot.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.snapshot.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.api.iserver.marketdata.snapshot.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.snapshot.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverMarketdataSnapshotQueryKey>
  >({
    queryKey: getV1ApiIserverMarketdataSnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.marketdata.snapshot.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverMarketdataSnapshot<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.snapshot.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.snapshot.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.snapshot.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverMarketdataSnapshotQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.api.iserver.marketdata.snapshot.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1ApiIserverMarketdataSnapshotQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverMarketdataUnsubscribeallQueryKey() {
  return ['v1', '/v1/api/iserver/marketdata/unsubscribeall'] as const
}

export function getV1ApiIserverMarketdataUnsubscribeallQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribeall.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribeall.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.api.iserver.marketdata.unsubscribeall.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribeall.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverMarketdataUnsubscribeallQueryKey>
  >({
    queryKey: getV1ApiIserverMarketdataUnsubscribeallQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.marketdata.unsubscribeall.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverMarketdataUnsubscribeall<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribeall.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribeall.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.marketdata.unsubscribeall.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverMarketdataUnsubscribeallQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.iserver.marketdata.unsubscribeall.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiIserverMarketdataUnsubscribeallQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverScannerParamsQueryKey() {
  return ['v1', '/v1/api/iserver/scanner/params'] as const
}

export function getV1ApiIserverScannerParamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.scanner.params.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.scanner.params.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.api.iserver.scanner.params.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.scanner.params.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverScannerParamsQueryKey>
  >({
    queryKey: getV1ApiIserverScannerParamsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.scanner.params.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverScannerParams<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.scanner.params.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.scanner.params.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.scanner.params.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverScannerParamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.iserver.scanner.params.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ApiIserverScannerParamsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiIserverSecdefBondFiltersQueryKey(
  options: Parameters<(typeof client.v1.api.iserver.secdef)['bond-filters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/secdef/bond-filters', keyArgs] as const
}

export function getV1ApiIserverSecdefBondFiltersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.api.iserver.secdef)['bond-filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.iserver.secdef)['bond-filters']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v1.api.iserver.secdef)['bond-filters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.iserver.secdef)['bond-filters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverSecdefBondFiltersQueryKey>
  >({
    queryKey: getV1ApiIserverSecdefBondFiltersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.secdef['bond-filters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverSecdefBondFilters<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.api.iserver.secdef)['bond-filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.iserver.secdef)['bond-filters']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.api.iserver.secdef)['bond-filters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverSecdefBondFiltersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.api.iserver.secdef)['bond-filters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1ApiIserverSecdefBondFiltersQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiIserverSecdefInfoQueryKey(
  options?: Parameters<typeof client.v1.api.iserver.secdef.info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/secdef/info', keyArgs] as const
}

export function getV1ApiIserverSecdefInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.info.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.api.iserver.secdef.info.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.secdef.info.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverSecdefInfoQueryKey>
  >({
    queryKey: getV1ApiIserverSecdefInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.secdef.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverSecdefInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.info.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.secdef.info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverSecdefInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.iserver.secdef.info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ApiIserverSecdefInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiIserverSecdefStrikesQueryKey(
  options: Parameters<typeof client.v1.api.iserver.secdef.strikes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/secdef/strikes', keyArgs] as const
}

export function getV1ApiIserverSecdefStrikesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.strikes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.strikes.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.api.iserver.secdef.strikes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.secdef.strikes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverSecdefStrikesQueryKey>
  >({
    queryKey: getV1ApiIserverSecdefStrikesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.secdef.strikes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverSecdefStrikes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.strikes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.iserver.secdef.strikes.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.secdef.strikes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverSecdefStrikesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.api.iserver.secdef.strikes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1ApiIserverSecdefStrikesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiIserverWatchlistsQueryKey(
  options?: Parameters<typeof client.v1.api.iserver.watchlists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/iserver/watchlists', keyArgs] as const
}

export function getV1ApiIserverWatchlistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.watchlists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.iserver.watchlists.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.api.iserver.watchlists.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.iserver.watchlists.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiIserverWatchlistsQueryKey>
  >({
    queryKey: getV1ApiIserverWatchlistsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.iserver.watchlists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiIserverWatchlists<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.iserver.watchlists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.iserver.watchlists.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.iserver.watchlists.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiIserverWatchlistsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.iserver.watchlists.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ApiIserverWatchlistsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiPortfolioAccountsQueryKey() {
  return ['v1', '/v1/api/portfolio/accounts'] as const
}

export function getV1ApiPortfolioAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.portfolio.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.portfolio.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.api.portfolio.accounts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.portfolio.accounts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiPortfolioAccountsQueryKey>
  >({
    queryKey: getV1ApiPortfolioAccountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.portfolio.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiPortfolioAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.portfolio.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.portfolio.accounts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.portfolio.accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiPortfolioAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.portfolio.accounts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ApiPortfolioAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiPortfolioPositionsConidQueryKey(
  params: Parameters<typeof client.v1.api.portfolio.positions>[0],
) {
  return ['v1', '/v1/api/portfolio/positions/{conid}', params] as const
}

export function getV1ApiPortfolioPositionsConidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio.positions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio.positions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio.positions>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.portfolio.positions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio.positions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiPortfolioPositionsConidQueryKey>
  >({
    queryKey: getV1ApiPortfolioPositionsConidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.portfolio
        .positions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiPortfolioPositionsConid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio.positions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio.positions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.portfolio.positions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio.positions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiPortfolioPositionsConidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio.positions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiPortfolioPositionsConidQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiPortfolioSubaccountsQueryKey() {
  return ['v1', '/v1/api/portfolio/subaccounts'] as const
}

export function getV1ApiPortfolioSubaccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.api.portfolio.subaccounts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiPortfolioSubaccountsQueryKey>
  >({
    queryKey: getV1ApiPortfolioSubaccountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.portfolio.subaccounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiPortfolioSubaccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiPortfolioSubaccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.portfolio.subaccounts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ApiPortfolioSubaccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiPortfolioSubaccounts2QueryKey(
  options?: Parameters<typeof client.v1.api.portfolio.subaccounts2.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/portfolio/subaccounts2', keyArgs] as const
}

export function getV1ApiPortfolioSubaccounts2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts2.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.api.portfolio.subaccounts2.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts2.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiPortfolioSubaccounts2QueryKey>
  >({
    queryKey: getV1ApiPortfolioSubaccounts2QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.portfolio.subaccounts2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiPortfolioSubaccounts2<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts2.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.portfolio.subaccounts2.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiPortfolioSubaccounts2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.portfolio.subaccounts2.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ApiPortfolioSubaccounts2QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiPortfolioAccountIdAllocationQueryKey(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['allocation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/portfolio/{accountId}/allocation', params, keyArgs] as const
}

export function getV1ApiPortfolioAccountIdAllocationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['allocation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['allocation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['allocation']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['allocation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiPortfolioAccountIdAllocationQueryKey>
  >({
    queryKey: getV1ApiPortfolioAccountIdAllocationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api
        .portfolio(params)
        .allocation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiPortfolioAccountIdAllocation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['allocation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['allocation']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.portfolio>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['allocation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiPortfolioAccountIdAllocationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['allocation']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiPortfolioAccountIdAllocationQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiPortfolioAccountIdComboPositionsQueryKey(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['combo']['positions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/portfolio/{accountId}/combo/positions', params, keyArgs] as const
}

export function getV1ApiPortfolioAccountIdComboPositionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['combo']['positions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.portfolio>['combo']['positions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['combo']['positions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['combo']['positions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiPortfolioAccountIdComboPositionsQueryKey>
  >({
    queryKey: getV1ApiPortfolioAccountIdComboPositionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api
        .portfolio(params)
        .combo.positions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiPortfolioAccountIdComboPositions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['combo']['positions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.api.portfolio>['combo']['positions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.portfolio>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.api.portfolio>['combo']['positions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiPortfolioAccountIdComboPositionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['combo']['positions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiPortfolioAccountIdComboPositionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiPortfolioAccountIdLedgerQueryKey(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['ledger']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/portfolio/{accountId}/ledger', params, keyArgs] as const
}

export function getV1ApiPortfolioAccountIdLedgerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['ledger']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['ledger']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['ledger']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['ledger']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiPortfolioAccountIdLedgerQueryKey>
  >({
    queryKey: getV1ApiPortfolioAccountIdLedgerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api
        .portfolio(params)
        .ledger.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiPortfolioAccountIdLedger<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['ledger']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['ledger']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.portfolio>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['ledger']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiPortfolioAccountIdLedgerQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['ledger']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiPortfolioAccountIdLedgerQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiPortfolioAccountIdMetaQueryKey(
  params: Parameters<typeof client.v1.api.portfolio>[0],
) {
  return ['v1', '/v1/api/portfolio/{accountId}/meta', params] as const
}

export function getV1ApiPortfolioAccountIdMetaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['meta']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['meta']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiPortfolioAccountIdMetaQueryKey>
  >({
    queryKey: getV1ApiPortfolioAccountIdMetaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api
        .portfolio(params)
        .meta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiPortfolioAccountIdMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['meta']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.portfolio>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['meta']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiPortfolioAccountIdMetaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['meta']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiPortfolioAccountIdMetaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiPortfolioAccountIdPositionConidQueryKey(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  params2: Parameters<ReturnType<typeof client.v1.api.portfolio>['position']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.api.portfolio>['position']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/portfolio/{accountId}/position/{conid}', params, params2, keyArgs] as const
}

export function getV1ApiPortfolioAccountIdPositionConidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['position']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['position']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  params2: Parameters<ReturnType<typeof client.v1.api.portfolio>['position']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.api.portfolio>['position']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['position']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiPortfolioAccountIdPositionConidQueryKey>
  >({
    queryKey: getV1ApiPortfolioAccountIdPositionConidQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api
        .portfolio(params)
        .position(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiPortfolioAccountIdPositionConid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['position']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['position']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.portfolio>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.api.portfolio>['position']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['position']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiPortfolioAccountIdPositionConidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.api.portfolio>['position']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiPortfolioAccountIdPositionConidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiPortfolioAccountIdPositionsPageIdQueryKey(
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

export function getV1ApiPortfolioAccountIdPositionsPageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  params2: Parameters<ReturnType<typeof client.v1.api.portfolio>['positions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiPortfolioAccountIdPositionsPageIdQueryKey>
  >({
    queryKey: getV1ApiPortfolioAccountIdPositionsPageIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api
        .portfolio(params)
        .positions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiPortfolioAccountIdPositionsPageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.portfolio>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.api.portfolio>['positions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiPortfolioAccountIdPositionsPageIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.api.portfolio>['positions']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiPortfolioAccountIdPositionsPageIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiPortfolioAccountIdSummaryQueryKey(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/portfolio/{accountId}/summary', params, keyArgs] as const
}

export function getV1ApiPortfolioAccountIdSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['summary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['summary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiPortfolioAccountIdSummaryQueryKey>
  >({
    queryKey: getV1ApiPortfolioAccountIdSummaryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api
        .portfolio(params)
        .summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiPortfolioAccountIdSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['summary']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.portfolio>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio>['summary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiPortfolioAccountIdSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio>['summary']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiPortfolioAccountIdSummaryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiPortfolio2AccountIdPositionsQueryKey(
  params: Parameters<typeof client.v1.api.portfolio2>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.portfolio2>['positions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/portfolio2/{accountId}/positions', params, keyArgs] as const
}

export function getV1ApiPortfolio2AccountIdPositionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio2>['positions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio2>['positions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.api.portfolio2>[0],
  options?: Parameters<ReturnType<typeof client.v1.api.portfolio2>['positions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio2>['positions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiPortfolio2AccountIdPositionsQueryKey>
  >({
    queryKey: getV1ApiPortfolio2AccountIdPositionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api
        .portfolio2(params)
        .positions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiPortfolio2AccountIdPositions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio2>['positions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio2>['positions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.api.portfolio2>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.portfolio2>['positions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiPortfolio2AccountIdPositionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.api.portfolio2>['positions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ApiPortfolio2AccountIdPositionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ApiSsoValidateQueryKey() {
  return ['v1', '/v1/api/sso/validate'] as const
}

export function getV1ApiSsoValidateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.sso.validate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.sso.validate.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.api.sso.validate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.api.sso.validate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiSsoValidateQueryKey>
  >({
    queryKey: getV1ApiSsoValidateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.sso.validate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiSsoValidate<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.sso.validate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.sso.validate.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.sso.validate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiSsoValidateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.api.sso.validate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ApiSsoValidateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiTrsrvAllConidsQueryKey(
  options: Parameters<(typeof client.v1.api.trsrv)['all-conids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/trsrv/all-conids', keyArgs] as const
}

export function getV1ApiTrsrvAllConidsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.api.trsrv)['all-conids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.trsrv)['all-conids']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v1.api.trsrv)['all-conids']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.api.trsrv)['all-conids']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiTrsrvAllConidsQueryKey>
  >({
    queryKey: getV1ApiTrsrvAllConidsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.trsrv['all-conids'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiTrsrvAllConids<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.api.trsrv)['all-conids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.api.trsrv)['all-conids']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.api.trsrv)['all-conids']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiTrsrvAllConidsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.api.trsrv)['all-conids']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1ApiTrsrvAllConidsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiTrsrvFuturesQueryKey(
  options: Parameters<typeof client.v1.api.trsrv.futures.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/trsrv/futures', keyArgs] as const
}

export function getV1ApiTrsrvFuturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.trsrv.futures.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.trsrv.futures.get>>['error'], null>,
>(options: Parameters<typeof client.v1.api.trsrv.futures.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.api.trsrv.futures.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiTrsrvFuturesQueryKey>
  >({
    queryKey: getV1ApiTrsrvFuturesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.trsrv.futures.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiTrsrvFutures<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.trsrv.futures.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.trsrv.futures.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.trsrv.futures.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiTrsrvFuturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.api.trsrv.futures.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1ApiTrsrvFuturesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiTrsrvSecdefQueryKey(
  options: Parameters<typeof client.v1.api.trsrv.secdef.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/trsrv/secdef', keyArgs] as const
}

export function getV1ApiTrsrvSecdefQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.get>>['error'], null>,
>(options: Parameters<typeof client.v1.api.trsrv.secdef.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiTrsrvSecdefQueryKey>
  >({
    queryKey: getV1ApiTrsrvSecdefQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.trsrv.secdef.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiTrsrvSecdef<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiTrsrvSecdefQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.api.trsrv.secdef.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1ApiTrsrvSecdefQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiTrsrvSecdefScheduleQueryKey(
  options: Parameters<typeof client.v1.api.trsrv.secdef.schedule.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/trsrv/secdef/schedule', keyArgs] as const
}

export function getV1ApiTrsrvSecdefScheduleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.schedule.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.schedule.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.api.trsrv.secdef.schedule.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.schedule.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiTrsrvSecdefScheduleQueryKey>
  >({
    queryKey: getV1ApiTrsrvSecdefScheduleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.trsrv.secdef.schedule.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiTrsrvSecdefSchedule<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.schedule.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.schedule.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.trsrv.secdef.schedule.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiTrsrvSecdefScheduleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.api.trsrv.secdef.schedule.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1ApiTrsrvSecdefScheduleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiTrsrvStocksQueryKey(
  options: Parameters<typeof client.v1.api.trsrv.stocks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/trsrv/stocks', keyArgs] as const
}

export function getV1ApiTrsrvStocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.trsrv.stocks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.trsrv.stocks.get>>['error'], null>,
>(options: Parameters<typeof client.v1.api.trsrv.stocks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.api.trsrv.stocks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiTrsrvStocksQueryKey>
  >({
    queryKey: getV1ApiTrsrvStocksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.trsrv.stocks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiTrsrvStocks<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.api.trsrv.stocks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.trsrv.stocks.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.trsrv.stocks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiTrsrvStocksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.api.trsrv.stocks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1ApiTrsrvStocksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ApiWsQueryKey(options: Parameters<typeof client.v1.api.ws.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/api/ws', keyArgs] as const
}

export function getV1ApiWsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.api.ws.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.ws.get>>['error'], null>,
>(options: Parameters<typeof client.v1.api.ws.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.api.ws.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApiWsQueryKey>
  >({
    queryKey: getV1ApiWsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.api.ws.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ApiWs<
  TData = Extract<Awaited<ReturnType<typeof client.v1.api.ws.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api.ws.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.api.ws.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1ApiWsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.api.ws.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1ApiWsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutV1ApiFyiDeliveryoptionsEmailMutationKey() {
  return ['v1', '/v1/api/fyi/deliveryoptions/email', 'PUT'] as const
}

export function getPutV1ApiFyiDeliveryoptionsEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.email.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.email.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.api.fyi.deliveryoptions.email.put>[0]
      options: Parameters<typeof client.v1.api.fyi.deliveryoptions.email.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ApiFyiDeliveryoptionsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fyi.deliveryoptions.email.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutV1ApiFyiDeliveryoptionsEmail<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.email.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api.fyi.deliveryoptions.email.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.api.fyi.deliveryoptions.email.put>[0]
            options: Parameters<typeof client.v1.api.fyi.deliveryoptions.email.put>[1]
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
    const mutationDefaults = getPutV1ApiFyiDeliveryoptionsEmailMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutV1ApiFyiNotificationsNotificationIdMutationKey() {
  return ['v1', '/v1/api/fyi/notifications/{notificationId}', 'PUT'] as const
}

export function getPutV1ApiFyiNotificationsNotificationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.notifications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.api.fyi.notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.notifications>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.api.fyi.notifications>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.api.fyi.notifications>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ApiFyiNotificationsNotificationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fyi.notifications(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutV1ApiFyiNotificationsNotificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.notifications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.api.fyi.notifications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.notifications>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.api.fyi.notifications>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.api.fyi.notifications>['put']>[1]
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
    const mutationDefaults = getPutV1ApiFyiNotificationsNotificationIdMutationOptions<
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

export function getDeleteV1ApiFyiDeliveryoptionsDeviceIdMutationKey() {
  return ['v1', '/v1/api/fyi/deliveryoptions/{deviceId}', 'DELETE'] as const
}

export function getDeleteV1ApiFyiDeliveryoptionsDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.deliveryoptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.api.fyi.deliveryoptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.deliveryoptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.api.fyi.deliveryoptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.api.fyi.deliveryoptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ApiFyiDeliveryoptionsDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.fyi.deliveryoptions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1ApiFyiDeliveryoptionsDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.deliveryoptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.api.fyi.deliveryoptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.api.fyi.deliveryoptions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.api.fyi.deliveryoptions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.api.fyi.deliveryoptions>['delete']>[1]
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
    const mutationDefaults = getDeleteV1ApiFyiDeliveryoptionsDeviceIdMutationOptions<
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

export function getDeleteV1ApiIserverAccountAccountIdAlertAlertIdMutationKey() {
  return ['v1', '/v1/api/iserver/account/{accountId}/alert/{alertId}', 'DELETE'] as const
}

export function getDeleteV1ApiIserverAccountAccountIdAlertAlertIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.api.iserver.account>[0],
  params2: Parameters<ReturnType<typeof client.v1.api.iserver.account>['alert']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ApiIserverAccountAccountIdAlertAlertIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api.iserver
        .account(params)
        .alert(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1ApiIserverAccountAccountIdAlertAlertId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.api.iserver.account>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.api.iserver.account>['alert']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.api.iserver.account>['alert']>['delete']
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
    const mutationDefaults = getDeleteV1ApiIserverAccountAccountIdAlertAlertIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
