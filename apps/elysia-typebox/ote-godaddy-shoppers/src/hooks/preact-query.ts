import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function usePostV1ShoppersSubaccount<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shoppers.subaccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ShoppersSubaccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useV1ShoppersShopperId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ShoppersShopperIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.shoppers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ShoppersShopperIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ShoppersShopperId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ShoppersShopperIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.shoppers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ShoppersShopperIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostV1ShoppersShopperId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.shoppers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ShoppersShopperIdMutationOptions<TError, TOnMutateResult>(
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

export function useDeleteV1ShoppersShopperId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.shoppers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ShoppersShopperIdMutationOptions<TError, TOnMutateResult>(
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

export function usePutV1ShoppersShopperIdFactorsPassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.shoppers>['factors']['password']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.shoppers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['factors']['password']['put']>>,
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ShoppersShopperIdFactorsPasswordMutationOptions<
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

export function useV1ShoppersShopperIdStatus<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ShoppersShopperIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.shoppers>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1ShoppersShopperIdStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ShoppersShopperIdStatus<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ShoppersShopperIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.shoppers>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1ShoppersShopperIdStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
