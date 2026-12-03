import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1ShoppersSubaccountMutationKey() {
  return ['v1', '/v1/shoppers/subaccount', 'POST'] as const
}

export function getPostV1ShoppersSubaccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shoppers.subaccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.shoppers.subaccount.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.shoppers.subaccount.post>[0]
      options?: Parameters<typeof client.v1.shoppers.subaccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ShoppersSubaccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.shoppers.subaccount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ShoppersSubaccount<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shoppers.subaccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.shoppers.subaccount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.shoppers.subaccount.post>[0]
            options?: Parameters<typeof client.v1.shoppers.subaccount.post>[1]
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
    const mutationDefaults = getPostV1ShoppersSubaccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ShoppersShopperIdQueryKey(
  params: Parameters<typeof client.v1.shoppers>[0],
  options?: Parameters<ReturnType<typeof client.v1.shoppers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/shoppers/{shopperId}', params, keyArgs] as const
}

export function getV1ShoppersShopperIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shoppers>[0],
  options?: Parameters<ReturnType<typeof client.v1.shoppers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ShoppersShopperIdQueryKey>
  >({
    queryKey: getV1ShoppersShopperIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .shoppers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ShoppersShopperId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.shoppers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ShoppersShopperIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.shoppers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ShoppersShopperIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1ShoppersShopperIdMutationKey() {
  return ['v1', '/v1/shoppers/{shopperId}', 'POST'] as const
}

export function getPostV1ShoppersShopperIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.shoppers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.shoppers>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.shoppers>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ShoppersShopperIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.shoppers(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ShoppersShopperId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.shoppers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.shoppers>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.shoppers>['post']>[1]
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
    const mutationDefaults = getPostV1ShoppersShopperIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteV1ShoppersShopperIdMutationKey() {
  return ['v1', '/v1/shoppers/{shopperId}', 'DELETE'] as const
}

export function getDeleteV1ShoppersShopperIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.shoppers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.shoppers>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.shoppers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ShoppersShopperIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.shoppers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1ShoppersShopperId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.shoppers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.shoppers>['delete']>[0]
            options: Parameters<ReturnType<typeof client.v1.shoppers>['delete']>[1]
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
    const mutationDefaults = getDeleteV1ShoppersShopperIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutV1ShoppersShopperIdFactorsPasswordMutationKey() {
  return ['v1', '/v1/shoppers/{shopperId}/factors/password', 'PUT'] as const
}

export function getPutV1ShoppersShopperIdFactorsPasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.shoppers>['factors']['password']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.shoppers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['factors']['password']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.shoppers>['factors']['password']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.shoppers>['factors']['password']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ShoppersShopperIdFactorsPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.shoppers(params).factors.password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutV1ShoppersShopperIdFactorsPassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.shoppers>['factors']['password']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.shoppers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.shoppers>['factors']['password']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.shoppers>['factors']['password']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.shoppers>['factors']['password']['put']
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
    const mutationDefaults = getPutV1ShoppersShopperIdFactorsPasswordMutationOptions<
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

export function getV1ShoppersShopperIdStatusQueryKey(
  params: Parameters<typeof client.v1.shoppers>[0],
  options: Parameters<ReturnType<typeof client.v1.shoppers>['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/shoppers/{shopperId}/status', params, keyArgs] as const
}

export function getV1ShoppersShopperIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shoppers>[0],
  options: Parameters<ReturnType<typeof client.v1.shoppers>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ShoppersShopperIdStatusQueryKey>
  >({
    queryKey: getV1ShoppersShopperIdStatusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .shoppers(params)
        .status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ShoppersShopperIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['status']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.shoppers>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ShoppersShopperIdStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.shoppers>['status']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1ShoppersShopperIdStatusQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
