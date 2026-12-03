import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getCustomerSupportKey() {
  return ['customer-support'] as const
}

export function getCustomerSupportCustomersQueryKey(
  options: Parameters<(typeof client)['customer-support']['customers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer-support', '/customer-support/customers', keyArgs] as const
}

export function getCustomerSupportCustomersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['customer-support']['customers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer-support']['customers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['customer-support']['customers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['customer-support']['customers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomerSupportCustomersQueryKey>
  >({
    queryKey: getCustomerSupportCustomersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['customer-support'].customers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCustomerSupportCustomers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['customer-support']['customers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer-support']['customers']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['customer-support']['customers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCustomerSupportCustomersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['customer-support']['customers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCustomerSupportCustomersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCustomerSupportCustomersMutationKey() {
  return ['customer-support', '/customer-support/customers', 'POST'] as const
}

export function getPostCustomerSupportCustomersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer-support']['customers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['customer-support']['customers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['customer-support']['customers']['post']>[0]
      options: Parameters<(typeof client)['customer-support']['customers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomerSupportCustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['customer-support'].customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCustomerSupportCustomers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer-support']['customers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['customer-support']['customers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['customer-support']['customers']['post']>[0]
            options: Parameters<(typeof client)['customer-support']['customers']['post']>[1]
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
    const mutationDefaults = getPostCustomerSupportCustomersMutationOptions<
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

export function getCustomerSupportCustomersIdQueryKey(
  params: Parameters<(typeof client)['customer-support']['customers']>[0],
  options: Parameters<ReturnType<(typeof client)['customer-support']['customers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer-support', '/customer-support/customers/{id}', params, keyArgs] as const
}

export function getCustomerSupportCustomersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['customer-support']['customers']>[0],
  options: Parameters<ReturnType<(typeof client)['customer-support']['customers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomerSupportCustomersIdQueryKey>
  >({
    queryKey: getCustomerSupportCustomersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['customer-support']
        .customers(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCustomerSupportCustomersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['customer-support']['customers']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCustomerSupportCustomersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['customer-support']['customers']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCustomerSupportCustomersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteCustomerSupportCustomersIdMutationKey() {
  return ['customer-support', '/customer-support/customers/{id}', 'DELETE'] as const
}

export function getDeleteCustomerSupportCustomersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['customer-support']['customers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['customer-support']['customers']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client)['customer-support']['customers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomerSupportCustomersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['customer-support']
        .customers(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCustomerSupportCustomersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['customer-support']['customers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['customer-support']['customers']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['customer-support']['customers']>['delete']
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
    const mutationDefaults = getDeleteCustomerSupportCustomersIdMutationOptions<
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

export function getPatchCustomerSupportCustomersIdMutationKey() {
  return ['customer-support', '/customer-support/customers/{id}', 'PATCH'] as const
}

export function getPatchCustomerSupportCustomersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['customer-support']['customers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['customer-support']['customers']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client)['customer-support']['customers']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCustomerSupportCustomersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['customer-support']
        .customers(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchCustomerSupportCustomersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['customer-support']['customers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['customer-support']['customers']>['patch']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['customer-support']['customers']>['patch']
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
    const mutationDefaults = getPatchCustomerSupportCustomersIdMutationOptions<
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
