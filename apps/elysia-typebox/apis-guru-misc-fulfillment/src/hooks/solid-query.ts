import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAccountingKey() {
  return ['accounting'] as const
}

export function getInventoryKey() {
  return ['inventory'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getOrdersKey() {
  return ['orders'] as const
}

export function getReturnsKey() {
  return ['returns'] as const
}

export function getTrackKey() {
  return ['track'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getAccountingQueryKey(options: Parameters<typeof client.accounting.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounting', '/accounting', keyArgs] as const
}

export function getAccountingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accounting.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.get>>['error'], null>,
>(options: Parameters<typeof client.accounting.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounting.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountingQueryKey>
  >({
    queryKey: getAccountingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounting.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccounting<
  TData = Extract<Awaited<ReturnType<typeof client.accounting.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounting.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.accounting.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.accounting.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getInventoryQueryKey(options?: Parameters<typeof client.inventory.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inventory', '/inventory', keyArgs] as const
}

export function getInventoryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.inventory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inventory.get>>['error'], null>,
>(options?: Parameters<typeof client.inventory.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.inventory.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInventoryQueryKey>
  >({
    queryKey: getInventoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inventory.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInventory<
  TData = Extract<Awaited<ReturnType<typeof client.inventory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inventory.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.inventory.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInventoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inventory.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInventoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostOauthAccessTokenMutationKey() {
  return ['oauth', '/oauth/access_token', 'POST'] as const
}

export function getPostOauthAccessTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.access_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.access_token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.access_token.post>[0]
      options?: Parameters<typeof client.oauth.access_token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthAccessTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.access_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthAccessToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.access_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth.access_token.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.access_token.post>[0]
            options?: Parameters<typeof client.oauth.access_token.post>[1]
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
    const mutationDefaults = getPostOauthAccessTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrdersQueryKey(options: Parameters<typeof client.orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orders', '/orders', keyArgs] as const
}

export function getOrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orders.get>>['error'], null>,
>(options: Parameters<typeof client.orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrdersQueryKey>
  >({
    queryKey: getOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.orders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOrders<
  TData = Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orders.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.orders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOrdersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostOrdersMutationKey() {
  return ['orders', '/orders', 'POST'] as const
}

export function getPostOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.orders.post>[0]
      options?: Parameters<typeof client.orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.orders.post>[0]
            options?: Parameters<typeof client.orders.post>[1]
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
    const mutationDefaults = getPostOrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrdersIdQueryKey(
  params: Parameters<typeof client.orders>[0],
  options?: Parameters<ReturnType<typeof client.orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orders', '/orders/{id}', params, keyArgs] as const
}

export function getOrdersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.orders>[0],
  options?: Parameters<ReturnType<typeof client.orders>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrdersIdQueryKey>
  >({
    queryKey: getOrdersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrdersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrdersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteOrdersIdMutationKey() {
  return ['orders', '/orders/{id}', 'DELETE'] as const
}

export function getDeleteOrdersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.orders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.orders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrdersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orders>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.orders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.orders>['delete']>[1]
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
    const mutationDefaults = getDeleteOrdersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutOrdersIdShipMutationKey() {
  return ['orders', '/orders/{id}/ship', 'PUT'] as const
}

export function getPutOrdersIdShipMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['ship']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['ship']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orders>['ship']['put']>[0]
      options?: Parameters<ReturnType<typeof client.orders>['ship']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrdersIdShipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders(params).ship.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrdersIdShip<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['ship']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orders>['ship']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.orders>['ship']['put']>[0]
            options?: Parameters<ReturnType<typeof client.orders>['ship']['put']>[1]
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
    const mutationDefaults = getPutOrdersIdShipMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutOrdersIdStatusMutationKey() {
  return ['orders', '/orders/{id}/status', 'PUT'] as const
}

export function getPutOrdersIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orders>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.orders>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrdersIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders(params).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrdersIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orders>['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.orders>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.orders>['status']['put']>[1]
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
    const mutationDefaults = getPutOrdersIdStatusMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getReturnsQueryKey(options: Parameters<typeof client.returns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['returns', '/returns', keyArgs] as const
}

export function getReturnsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.returns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.returns.get>>['error'], null>,
>(options: Parameters<typeof client.returns.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.returns.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReturnsQueryKey>
  >({
    queryKey: getReturnsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.returns.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReturns<
  TData = Extract<Awaited<ReturnType<typeof client.returns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.returns.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.returns.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReturnsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.returns.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReturnsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutReturnsMutationKey() {
  return ['returns', '/returns', 'PUT'] as const
}

export function getPutReturnsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.returns.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.returns.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.returns.put>[0]
      options?: Parameters<typeof client.returns.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutReturnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.returns.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutReturns<
  TError = Exclude<Awaited<ReturnType<typeof client.returns.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.returns.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.returns.put>[0]
            options?: Parameters<typeof client.returns.put>[1]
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
    const mutationDefaults = getPutReturnsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTrackQueryKey(options?: Parameters<typeof client.track.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['track', '/track', keyArgs] as const
}

export function getTrackQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.track.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.track.get>>['error'], null>,
>(options?: Parameters<typeof client.track.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.track.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTrackQueryKey>
  >({
    queryKey: getTrackQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.track.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTrack<
  TData = Extract<Awaited<ReturnType<typeof client.track.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.track.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.track.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTrackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.track.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTrackQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUsersMeQueryKey() {
  return ['users', '/users/me'] as const
}

export function getUsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeQueryKey>
  >({
    queryKey: getUsersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
