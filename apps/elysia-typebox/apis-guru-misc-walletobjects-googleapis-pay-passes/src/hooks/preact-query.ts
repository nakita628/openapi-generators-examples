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

export function getWalletobjectsKey() {
  return ['walletobjects'] as const
}

export function getWalletobjectsV1EventTicketClassQueryKey(
  options?: Parameters<typeof client.walletobjects.v1.eventTicketClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/eventTicketClass', keyArgs] as const
}

export function getWalletobjectsV1EventTicketClassQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.walletobjects.v1.eventTicketClass.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1EventTicketClassQueryKey>
  >({
    queryKey: getWalletobjectsV1EventTicketClassQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1.eventTicketClass.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1EventTicketClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1EventTicketClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.eventTicketClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1EventTicketClassQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1EventTicketClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1EventTicketClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.eventTicketClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1EventTicketClassQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWalletobjectsV1EventTicketClassMutationKey() {
  return ['walletobjects', '/walletobjects/v1/eventTicketClass', 'POST'] as const
}

export function getPostWalletobjectsV1EventTicketClassMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.walletobjects.v1.eventTicketClass.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.eventTicketClass.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1EventTicketClassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.eventTicketClass.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1EventTicketClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.walletobjects.v1.eventTicketClass.post>[0]
          options?: Parameters<typeof client.walletobjects.v1.eventTicketClass.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletobjectsV1EventTicketClassMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletobjectsV1EventTicketClassResourceIdQueryKey(
  params: Parameters<typeof client.walletobjects.v1.eventTicketClass>[0],
) {
  return ['walletobjects', '/walletobjects/v1/eventTicketClass/{resourceId}', params] as const
}

export function getWalletobjectsV1EventTicketClassResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketClass>[0],
  options?: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1EventTicketClassResourceIdQueryKey>
  >({
    queryKey: getWalletobjectsV1EventTicketClassResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1
        .eventTicketClass(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1EventTicketClassResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketClass>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1EventTicketClassResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1EventTicketClassResourceIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1EventTicketClassResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketClass>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1EventTicketClassResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1EventTicketClassResourceIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWalletobjectsV1EventTicketClassResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/eventTicketClass/{resourceId}', 'PUT'] as const
}

export function getPutWalletobjectsV1EventTicketClassResourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.eventTicketClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['put']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWalletobjectsV1EventTicketClassResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .eventTicketClass(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWalletobjectsV1EventTicketClassResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.walletobjects.v1.eventTicketClass>['put']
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
  const mutationDefaults = getPutWalletobjectsV1EventTicketClassResourceIdMutationOptions<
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

export function getPatchWalletobjectsV1EventTicketClassResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/eventTicketClass/{resourceId}', 'PATCH'] as const
}

export function getPatchWalletobjectsV1EventTicketClassResourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.eventTicketClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWalletobjectsV1EventTicketClassResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .eventTicketClass(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWalletobjectsV1EventTicketClassResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.walletobjects.v1.eventTicketClass>['patch']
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
  const mutationDefaults = getPatchWalletobjectsV1EventTicketClassResourceIdMutationOptions<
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

export function getPostWalletobjectsV1EventTicketClassResourceIdAddMessageMutationKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/eventTicketClass/{resourceId}/addMessage',
    'POST',
  ] as const
}

export function getPostWalletobjectsV1EventTicketClassResourceIdAddMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.eventTicketClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.walletobjects.v1.eventTicketClass>['addMessage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.walletobjects.v1.eventTicketClass>['addMessage']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.walletobjects.v1.eventTicketClass>['addMessage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1EventTicketClassResourceIdAddMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .eventTicketClass(params)
        .addMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1EventTicketClassResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.walletobjects.v1.eventTicketClass>['addMessage']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.walletobjects.v1.eventTicketClass>['addMessage']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.walletobjects.v1.eventTicketClass>['addMessage']['post']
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
  const mutationDefaults =
    getPostWalletobjectsV1EventTicketClassResourceIdAddMessageMutationOptions<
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

export function getWalletobjectsV1EventTicketObjectQueryKey(
  options?: Parameters<typeof client.walletobjects.v1.eventTicketObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/eventTicketObject', keyArgs] as const
}

export function getWalletobjectsV1EventTicketObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.walletobjects.v1.eventTicketObject.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1EventTicketObjectQueryKey>
  >({
    queryKey: getWalletobjectsV1EventTicketObjectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1.eventTicketObject.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1EventTicketObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1EventTicketObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.eventTicketObject.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1EventTicketObjectQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1EventTicketObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1EventTicketObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.eventTicketObject.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1EventTicketObjectQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWalletobjectsV1EventTicketObjectMutationKey() {
  return ['walletobjects', '/walletobjects/v1/eventTicketObject', 'POST'] as const
}

export function getPostWalletobjectsV1EventTicketObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.walletobjects.v1.eventTicketObject.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.eventTicketObject.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1EventTicketObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.eventTicketObject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1EventTicketObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.walletobjects.v1.eventTicketObject.post>[0]
          options?: Parameters<typeof client.walletobjects.v1.eventTicketObject.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletobjectsV1EventTicketObjectMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletobjectsV1EventTicketObjectResourceIdQueryKey(
  params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0],
) {
  return ['walletobjects', '/walletobjects/v1/eventTicketObject/{resourceId}', params] as const
}

export function getWalletobjectsV1EventTicketObjectResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0],
  options?: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1EventTicketObjectResourceIdQueryKey>
  >({
    queryKey: getWalletobjectsV1EventTicketObjectResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1
        .eventTicketObject(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1EventTicketObjectResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1EventTicketObjectResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1EventTicketObjectResourceIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1EventTicketObjectResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1EventTicketObjectResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1EventTicketObjectResourceIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWalletobjectsV1EventTicketObjectResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/eventTicketObject/{resourceId}', 'PUT'] as const
}

export function getPutWalletobjectsV1EventTicketObjectResourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['put']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWalletobjectsV1EventTicketObjectResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .eventTicketObject(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWalletobjectsV1EventTicketObjectResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.walletobjects.v1.eventTicketObject>['put']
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
  const mutationDefaults = getPutWalletobjectsV1EventTicketObjectResourceIdMutationOptions<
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

export function getPatchWalletobjectsV1EventTicketObjectResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/eventTicketObject/{resourceId}', 'PATCH'] as const
}

export function getPatchWalletobjectsV1EventTicketObjectResourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWalletobjectsV1EventTicketObjectResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .eventTicketObject(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWalletobjectsV1EventTicketObjectResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.walletobjects.v1.eventTicketObject>['patch']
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
  const mutationDefaults = getPatchWalletobjectsV1EventTicketObjectResourceIdMutationOptions<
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

export function getPostWalletobjectsV1EventTicketObjectResourceIdAddMessageMutationKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/eventTicketObject/{resourceId}/addMessage',
    'POST',
  ] as const
}

export function getPostWalletobjectsV1EventTicketObjectResourceIdAddMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.walletobjects.v1.eventTicketObject>['addMessage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.walletobjects.v1.eventTicketObject>['addMessage']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.walletobjects.v1.eventTicketObject>['addMessage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1EventTicketObjectResourceIdAddMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .eventTicketObject(params)
        .addMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1EventTicketObjectResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.walletobjects.v1.eventTicketObject>['addMessage']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.walletobjects.v1.eventTicketObject>['addMessage']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.walletobjects.v1.eventTicketObject>['addMessage']['post']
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
  const mutationDefaults =
    getPostWalletobjectsV1EventTicketObjectResourceIdAddMessageMutationOptions<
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

export function getPostWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjectsMutationKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/eventTicketObject/{resourceId}/modifyLinkedOfferObjects',
    'POST',
  ] as const
}

export function getPostWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjectsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.walletobjects.v1.eventTicketObject
        >['modifyLinkedOfferObjects']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.walletobjects.v1.eventTicketObject
          >['modifyLinkedOfferObjects']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.walletobjects.v1.eventTicketObject
        >['modifyLinkedOfferObjects']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.walletobjects.v1.eventTicketObject
        >['modifyLinkedOfferObjects']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .eventTicketObject(params)
        .modifyLinkedOfferObjects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjects<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.walletobjects.v1.eventTicketObject
        >['modifyLinkedOfferObjects']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.walletobjects.v1.eventTicketObject
              >['modifyLinkedOfferObjects']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.walletobjects.v1.eventTicketObject
            >['modifyLinkedOfferObjects']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.walletobjects.v1.eventTicketObject
            >['modifyLinkedOfferObjects']['post']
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
  const mutationDefaults =
    getPostWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjectsMutationOptions<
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

export function getWalletobjectsV1FlightClassQueryKey(
  options?: Parameters<typeof client.walletobjects.v1.flightClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/flightClass', keyArgs] as const
}

export function getWalletobjectsV1FlightClassQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.walletobjects.v1.flightClass.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1FlightClassQueryKey>
  >({
    queryKey: getWalletobjectsV1FlightClassQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1.flightClass.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1FlightClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1FlightClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.flightClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWalletobjectsV1FlightClassQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1FlightClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1FlightClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.flightClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWalletobjectsV1FlightClassQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWalletobjectsV1FlightClassMutationKey() {
  return ['walletobjects', '/walletobjects/v1/flightClass', 'POST'] as const
}

export function getPostWalletobjectsV1FlightClassMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.walletobjects.v1.flightClass.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.flightClass.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1FlightClassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.flightClass.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1FlightClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.walletobjects.v1.flightClass.post>[0]
          options?: Parameters<typeof client.walletobjects.v1.flightClass.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletobjectsV1FlightClassMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletobjectsV1FlightClassResourceIdQueryKey(
  params: Parameters<typeof client.walletobjects.v1.flightClass>[0],
) {
  return ['walletobjects', '/walletobjects/v1/flightClass/{resourceId}', params] as const
}

export function getWalletobjectsV1FlightClassResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.flightClass>[0],
  options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1FlightClassResourceIdQueryKey>
  >({
    queryKey: getWalletobjectsV1FlightClassResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1
        .flightClass(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1FlightClassResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.flightClass>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1FlightClassResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1FlightClassResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1FlightClassResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.flightClass>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1FlightClassResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1FlightClassResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWalletobjectsV1FlightClassResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/flightClass/{resourceId}', 'PUT'] as const
}

export function getPutWalletobjectsV1FlightClassResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.flightClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['put']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWalletobjectsV1FlightClassResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.flightClass(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWalletobjectsV1FlightClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.flightClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['put']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWalletobjectsV1FlightClassResourceIdMutationOptions<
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

export function getPatchWalletobjectsV1FlightClassResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/flightClass/{resourceId}', 'PATCH'] as const
}

export function getPatchWalletobjectsV1FlightClassResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.flightClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWalletobjectsV1FlightClassResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.flightClass(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWalletobjectsV1FlightClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.flightClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWalletobjectsV1FlightClassResourceIdMutationOptions<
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

export function getPostWalletobjectsV1FlightClassResourceIdAddMessageMutationKey() {
  return ['walletobjects', '/walletobjects/v1/flightClass/{resourceId}/addMessage', 'POST'] as const
}

export function getPostWalletobjectsV1FlightClassResourceIdAddMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.flightClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['addMessage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.walletobjects.v1.flightClass>['addMessage']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.walletobjects.v1.flightClass>['addMessage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1FlightClassResourceIdAddMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .flightClass(params)
        .addMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1FlightClassResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.flightClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['addMessage']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.walletobjects.v1.flightClass>['addMessage']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.walletobjects.v1.flightClass>['addMessage']['post']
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
  const mutationDefaults = getPostWalletobjectsV1FlightClassResourceIdAddMessageMutationOptions<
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

export function getWalletobjectsV1FlightObjectQueryKey(
  options?: Parameters<typeof client.walletobjects.v1.flightObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/flightObject', keyArgs] as const
}

export function getWalletobjectsV1FlightObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.walletobjects.v1.flightObject.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1FlightObjectQueryKey>
  >({
    queryKey: getWalletobjectsV1FlightObjectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1.flightObject.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1FlightObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1FlightObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.flightObject.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1FlightObjectQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1FlightObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1FlightObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.flightObject.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1FlightObjectQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWalletobjectsV1FlightObjectMutationKey() {
  return ['walletobjects', '/walletobjects/v1/flightObject', 'POST'] as const
}

export function getPostWalletobjectsV1FlightObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.walletobjects.v1.flightObject.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.flightObject.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1FlightObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.flightObject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1FlightObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.walletobjects.v1.flightObject.post>[0]
          options?: Parameters<typeof client.walletobjects.v1.flightObject.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletobjectsV1FlightObjectMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletobjectsV1FlightObjectResourceIdQueryKey(
  params: Parameters<typeof client.walletobjects.v1.flightObject>[0],
) {
  return ['walletobjects', '/walletobjects/v1/flightObject/{resourceId}', params] as const
}

export function getWalletobjectsV1FlightObjectResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.flightObject>[0],
  options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1FlightObjectResourceIdQueryKey>
  >({
    queryKey: getWalletobjectsV1FlightObjectResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1
        .flightObject(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1FlightObjectResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.flightObject>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1FlightObjectResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1FlightObjectResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1FlightObjectResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.flightObject>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1FlightObjectResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1FlightObjectResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWalletobjectsV1FlightObjectResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/flightObject/{resourceId}', 'PUT'] as const
}

export function getPutWalletobjectsV1FlightObjectResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.flightObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['put']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWalletobjectsV1FlightObjectResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.flightObject(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWalletobjectsV1FlightObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.flightObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['put']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWalletobjectsV1FlightObjectResourceIdMutationOptions<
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

export function getPatchWalletobjectsV1FlightObjectResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/flightObject/{resourceId}', 'PATCH'] as const
}

export function getPatchWalletobjectsV1FlightObjectResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.flightObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWalletobjectsV1FlightObjectResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .flightObject(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWalletobjectsV1FlightObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.flightObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWalletobjectsV1FlightObjectResourceIdMutationOptions<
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

export function getPostWalletobjectsV1FlightObjectResourceIdAddMessageMutationKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/flightObject/{resourceId}/addMessage',
    'POST',
  ] as const
}

export function getPostWalletobjectsV1FlightObjectResourceIdAddMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.flightObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['addMessage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.walletobjects.v1.flightObject>['addMessage']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.walletobjects.v1.flightObject>['addMessage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1FlightObjectResourceIdAddMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .flightObject(params)
        .addMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1FlightObjectResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.flightObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.walletobjects.v1.flightObject>['addMessage']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.walletobjects.v1.flightObject>['addMessage']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.walletobjects.v1.flightObject>['addMessage']['post']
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
  const mutationDefaults = getPostWalletobjectsV1FlightObjectResourceIdAddMessageMutationOptions<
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

export function getWalletobjectsV1GenericClassQueryKey(
  options?: Parameters<typeof client.walletobjects.v1.genericClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/genericClass', keyArgs] as const
}

export function getWalletobjectsV1GenericClassQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.walletobjects.v1.genericClass.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1GenericClassQueryKey>
  >({
    queryKey: getWalletobjectsV1GenericClassQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1.genericClass.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1GenericClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1GenericClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.genericClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1GenericClassQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1GenericClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1GenericClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.genericClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1GenericClassQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWalletobjectsV1GenericClassMutationKey() {
  return ['walletobjects', '/walletobjects/v1/genericClass', 'POST'] as const
}

export function getPostWalletobjectsV1GenericClassMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.walletobjects.v1.genericClass.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.genericClass.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1GenericClassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.genericClass.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1GenericClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.walletobjects.v1.genericClass.post>[0]
          options?: Parameters<typeof client.walletobjects.v1.genericClass.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletobjectsV1GenericClassMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletobjectsV1GenericClassResourceIdQueryKey(
  params: Parameters<typeof client.walletobjects.v1.genericClass>[0],
) {
  return ['walletobjects', '/walletobjects/v1/genericClass/{resourceId}', params] as const
}

export function getWalletobjectsV1GenericClassResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.genericClass>[0],
  options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1GenericClassResourceIdQueryKey>
  >({
    queryKey: getWalletobjectsV1GenericClassResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1
        .genericClass(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1GenericClassResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.genericClass>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1GenericClassResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1GenericClassResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1GenericClassResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.genericClass>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1GenericClassResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1GenericClassResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWalletobjectsV1GenericClassResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/genericClass/{resourceId}', 'PUT'] as const
}

export function getPutWalletobjectsV1GenericClassResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.genericClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['put']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWalletobjectsV1GenericClassResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.genericClass(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWalletobjectsV1GenericClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.genericClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['put']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWalletobjectsV1GenericClassResourceIdMutationOptions<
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

export function getPatchWalletobjectsV1GenericClassResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/genericClass/{resourceId}', 'PATCH'] as const
}

export function getPatchWalletobjectsV1GenericClassResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.genericClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWalletobjectsV1GenericClassResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .genericClass(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWalletobjectsV1GenericClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.genericClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWalletobjectsV1GenericClassResourceIdMutationOptions<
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

export function getWalletobjectsV1GenericObjectQueryKey(
  options?: Parameters<typeof client.walletobjects.v1.genericObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/genericObject', keyArgs] as const
}

export function getWalletobjectsV1GenericObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.walletobjects.v1.genericObject.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1GenericObjectQueryKey>
  >({
    queryKey: getWalletobjectsV1GenericObjectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1.genericObject.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1GenericObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1GenericObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.genericObject.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1GenericObjectQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1GenericObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1GenericObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.genericObject.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1GenericObjectQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWalletobjectsV1GenericObjectMutationKey() {
  return ['walletobjects', '/walletobjects/v1/genericObject', 'POST'] as const
}

export function getPostWalletobjectsV1GenericObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.walletobjects.v1.genericObject.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.genericObject.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1GenericObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.genericObject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1GenericObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.walletobjects.v1.genericObject.post>[0]
          options?: Parameters<typeof client.walletobjects.v1.genericObject.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletobjectsV1GenericObjectMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletobjectsV1GenericObjectResourceIdQueryKey(
  params: Parameters<typeof client.walletobjects.v1.genericObject>[0],
) {
  return ['walletobjects', '/walletobjects/v1/genericObject/{resourceId}', params] as const
}

export function getWalletobjectsV1GenericObjectResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.genericObject>[0],
  options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1GenericObjectResourceIdQueryKey>
  >({
    queryKey: getWalletobjectsV1GenericObjectResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1
        .genericObject(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1GenericObjectResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.genericObject>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1GenericObjectResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1GenericObjectResourceIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1GenericObjectResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.genericObject>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1GenericObjectResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1GenericObjectResourceIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWalletobjectsV1GenericObjectResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/genericObject/{resourceId}', 'PUT'] as const
}

export function getPutWalletobjectsV1GenericObjectResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.genericObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['put']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWalletobjectsV1GenericObjectResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.genericObject(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWalletobjectsV1GenericObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.genericObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['put']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWalletobjectsV1GenericObjectResourceIdMutationOptions<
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

export function getPatchWalletobjectsV1GenericObjectResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/genericObject/{resourceId}', 'PATCH'] as const
}

export function getPatchWalletobjectsV1GenericObjectResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.genericObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWalletobjectsV1GenericObjectResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .genericObject(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWalletobjectsV1GenericObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.genericObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWalletobjectsV1GenericObjectResourceIdMutationOptions<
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

export function getWalletobjectsV1GiftCardClassQueryKey(
  options?: Parameters<typeof client.walletobjects.v1.giftCardClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/giftCardClass', keyArgs] as const
}

export function getWalletobjectsV1GiftCardClassQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.walletobjects.v1.giftCardClass.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1GiftCardClassQueryKey>
  >({
    queryKey: getWalletobjectsV1GiftCardClassQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1.giftCardClass.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1GiftCardClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1GiftCardClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.giftCardClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1GiftCardClassQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1GiftCardClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1GiftCardClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.giftCardClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1GiftCardClassQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWalletobjectsV1GiftCardClassMutationKey() {
  return ['walletobjects', '/walletobjects/v1/giftCardClass', 'POST'] as const
}

export function getPostWalletobjectsV1GiftCardClassMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.walletobjects.v1.giftCardClass.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.giftCardClass.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1GiftCardClassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.giftCardClass.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1GiftCardClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.walletobjects.v1.giftCardClass.post>[0]
          options?: Parameters<typeof client.walletobjects.v1.giftCardClass.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletobjectsV1GiftCardClassMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletobjectsV1GiftCardClassResourceIdQueryKey(
  params: Parameters<typeof client.walletobjects.v1.giftCardClass>[0],
) {
  return ['walletobjects', '/walletobjects/v1/giftCardClass/{resourceId}', params] as const
}

export function getWalletobjectsV1GiftCardClassResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardClass>[0],
  options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1GiftCardClassResourceIdQueryKey>
  >({
    queryKey: getWalletobjectsV1GiftCardClassResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1
        .giftCardClass(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1GiftCardClassResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardClass>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1GiftCardClassResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1GiftCardClassResourceIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1GiftCardClassResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardClass>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1GiftCardClassResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1GiftCardClassResourceIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWalletobjectsV1GiftCardClassResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/giftCardClass/{resourceId}', 'PUT'] as const
}

export function getPutWalletobjectsV1GiftCardClassResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.giftCardClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['put']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWalletobjectsV1GiftCardClassResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.giftCardClass(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWalletobjectsV1GiftCardClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['put']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWalletobjectsV1GiftCardClassResourceIdMutationOptions<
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

export function getPatchWalletobjectsV1GiftCardClassResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/giftCardClass/{resourceId}', 'PATCH'] as const
}

export function getPatchWalletobjectsV1GiftCardClassResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.giftCardClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWalletobjectsV1GiftCardClassResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .giftCardClass(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWalletobjectsV1GiftCardClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWalletobjectsV1GiftCardClassResourceIdMutationOptions<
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

export function getPostWalletobjectsV1GiftCardClassResourceIdAddMessageMutationKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/giftCardClass/{resourceId}/addMessage',
    'POST',
  ] as const
}

export function getPostWalletobjectsV1GiftCardClassResourceIdAddMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.giftCardClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['addMessage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.walletobjects.v1.giftCardClass>['addMessage']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.walletobjects.v1.giftCardClass>['addMessage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1GiftCardClassResourceIdAddMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .giftCardClass(params)
        .addMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1GiftCardClassResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.walletobjects.v1.giftCardClass>['addMessage']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.walletobjects.v1.giftCardClass>['addMessage']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.walletobjects.v1.giftCardClass>['addMessage']['post']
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
  const mutationDefaults = getPostWalletobjectsV1GiftCardClassResourceIdAddMessageMutationOptions<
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

export function getWalletobjectsV1GiftCardObjectQueryKey(
  options?: Parameters<typeof client.walletobjects.v1.giftCardObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/giftCardObject', keyArgs] as const
}

export function getWalletobjectsV1GiftCardObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.walletobjects.v1.giftCardObject.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1GiftCardObjectQueryKey>
  >({
    queryKey: getWalletobjectsV1GiftCardObjectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1.giftCardObject.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1GiftCardObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1GiftCardObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.giftCardObject.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1GiftCardObjectQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1GiftCardObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1GiftCardObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.giftCardObject.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1GiftCardObjectQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWalletobjectsV1GiftCardObjectMutationKey() {
  return ['walletobjects', '/walletobjects/v1/giftCardObject', 'POST'] as const
}

export function getPostWalletobjectsV1GiftCardObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.walletobjects.v1.giftCardObject.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.giftCardObject.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1GiftCardObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.giftCardObject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1GiftCardObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.walletobjects.v1.giftCardObject.post>[0]
          options?: Parameters<typeof client.walletobjects.v1.giftCardObject.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletobjectsV1GiftCardObjectMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletobjectsV1GiftCardObjectResourceIdQueryKey(
  params: Parameters<typeof client.walletobjects.v1.giftCardObject>[0],
) {
  return ['walletobjects', '/walletobjects/v1/giftCardObject/{resourceId}', params] as const
}

export function getWalletobjectsV1GiftCardObjectResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardObject>[0],
  options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1GiftCardObjectResourceIdQueryKey>
  >({
    queryKey: getWalletobjectsV1GiftCardObjectResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1
        .giftCardObject(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1GiftCardObjectResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardObject>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1GiftCardObjectResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1GiftCardObjectResourceIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1GiftCardObjectResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardObject>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1GiftCardObjectResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1GiftCardObjectResourceIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWalletobjectsV1GiftCardObjectResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/giftCardObject/{resourceId}', 'PUT'] as const
}

export function getPutWalletobjectsV1GiftCardObjectResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.giftCardObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['put']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWalletobjectsV1GiftCardObjectResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .giftCardObject(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWalletobjectsV1GiftCardObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['put']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWalletobjectsV1GiftCardObjectResourceIdMutationOptions<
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

export function getPatchWalletobjectsV1GiftCardObjectResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/giftCardObject/{resourceId}', 'PATCH'] as const
}

export function getPatchWalletobjectsV1GiftCardObjectResourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.giftCardObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWalletobjectsV1GiftCardObjectResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .giftCardObject(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWalletobjectsV1GiftCardObjectResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.walletobjects.v1.giftCardObject>['patch']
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
  const mutationDefaults = getPatchWalletobjectsV1GiftCardObjectResourceIdMutationOptions<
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

export function getPostWalletobjectsV1GiftCardObjectResourceIdAddMessageMutationKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/giftCardObject/{resourceId}/addMessage',
    'POST',
  ] as const
}

export function getPostWalletobjectsV1GiftCardObjectResourceIdAddMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.giftCardObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['addMessage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.walletobjects.v1.giftCardObject>['addMessage']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.walletobjects.v1.giftCardObject>['addMessage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1GiftCardObjectResourceIdAddMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .giftCardObject(params)
        .addMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1GiftCardObjectResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.walletobjects.v1.giftCardObject>['addMessage']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.walletobjects.v1.giftCardObject>['addMessage']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.walletobjects.v1.giftCardObject>['addMessage']['post']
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
  const mutationDefaults = getPostWalletobjectsV1GiftCardObjectResourceIdAddMessageMutationOptions<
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

export function getWalletobjectsV1IssuerQueryKey() {
  return ['walletobjects', '/walletobjects/v1/issuer'] as const
}

export function getWalletobjectsV1IssuerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.issuer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.walletobjects.v1.issuer.get>>['error'], null>,
>(options?: Parameters<typeof client.walletobjects.v1.issuer.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.issuer.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1IssuerQueryKey>
  >({
    queryKey: getWalletobjectsV1IssuerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1.issuer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1Issuer<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.issuer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.walletobjects.v1.issuer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.issuer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1IssuerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.issuer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWalletobjectsV1IssuerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1Issuer<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.issuer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.walletobjects.v1.issuer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.issuer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1IssuerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.issuer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWalletobjectsV1IssuerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWalletobjectsV1IssuerMutationKey() {
  return ['walletobjects', '/walletobjects/v1/issuer', 'POST'] as const
}

export function getPostWalletobjectsV1IssuerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.walletobjects.v1.issuer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.issuer.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.walletobjects.v1.issuer.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.issuer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1IssuerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.issuer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1Issuer<
  TError = Exclude<Awaited<ReturnType<typeof client.walletobjects.v1.issuer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.issuer.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.walletobjects.v1.issuer.post>[0]
          options?: Parameters<typeof client.walletobjects.v1.issuer.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletobjectsV1IssuerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletobjectsV1IssuerResourceIdQueryKey(
  params: Parameters<typeof client.walletobjects.v1.issuer>[0],
) {
  return ['walletobjects', '/walletobjects/v1/issuer/{resourceId}', params] as const
}

export function getWalletobjectsV1IssuerResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.issuer>[0],
  options?: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1IssuerResourceIdQueryKey>
  >({
    queryKey: getWalletobjectsV1IssuerResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1
        .issuer(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1IssuerResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.issuer>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1IssuerResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1IssuerResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1IssuerResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.issuer>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1IssuerResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1IssuerResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWalletobjectsV1IssuerResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/issuer/{resourceId}', 'PUT'] as const
}

export function getPutWalletobjectsV1IssuerResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.issuer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['put']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWalletobjectsV1IssuerResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.issuer(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWalletobjectsV1IssuerResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.issuer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['put']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWalletobjectsV1IssuerResourceIdMutationOptions<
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

export function getPatchWalletobjectsV1IssuerResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/issuer/{resourceId}', 'PATCH'] as const
}

export function getPatchWalletobjectsV1IssuerResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.issuer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWalletobjectsV1IssuerResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.issuer(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWalletobjectsV1IssuerResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.issuer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWalletobjectsV1IssuerResourceIdMutationOptions<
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

export function getPostWalletobjectsV1JwtMutationKey() {
  return ['walletobjects', '/walletobjects/v1/jwt', 'POST'] as const
}

export function getPostWalletobjectsV1JwtMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.walletobjects.v1.jwt.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.walletobjects.v1.jwt.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.walletobjects.v1.jwt.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.jwt.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1JwtMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.jwt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1Jwt<
  TError = Exclude<Awaited<ReturnType<typeof client.walletobjects.v1.jwt.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.jwt.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.walletobjects.v1.jwt.post>[0]
          options?: Parameters<typeof client.walletobjects.v1.jwt.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletobjectsV1JwtMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletobjectsV1LoyaltyClassQueryKey(
  options?: Parameters<typeof client.walletobjects.v1.loyaltyClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/loyaltyClass', keyArgs] as const
}

export function getWalletobjectsV1LoyaltyClassQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.walletobjects.v1.loyaltyClass.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1LoyaltyClassQueryKey>
  >({
    queryKey: getWalletobjectsV1LoyaltyClassQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1.loyaltyClass.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1LoyaltyClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1LoyaltyClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.loyaltyClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1LoyaltyClassQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1LoyaltyClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1LoyaltyClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.loyaltyClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1LoyaltyClassQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWalletobjectsV1LoyaltyClassMutationKey() {
  return ['walletobjects', '/walletobjects/v1/loyaltyClass', 'POST'] as const
}

export function getPostWalletobjectsV1LoyaltyClassMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.walletobjects.v1.loyaltyClass.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.loyaltyClass.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1LoyaltyClassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.loyaltyClass.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1LoyaltyClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.walletobjects.v1.loyaltyClass.post>[0]
          options?: Parameters<typeof client.walletobjects.v1.loyaltyClass.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletobjectsV1LoyaltyClassMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletobjectsV1LoyaltyClassResourceIdQueryKey(
  params: Parameters<typeof client.walletobjects.v1.loyaltyClass>[0],
) {
  return ['walletobjects', '/walletobjects/v1/loyaltyClass/{resourceId}', params] as const
}

export function getWalletobjectsV1LoyaltyClassResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyClass>[0],
  options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1LoyaltyClassResourceIdQueryKey>
  >({
    queryKey: getWalletobjectsV1LoyaltyClassResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1
        .loyaltyClass(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1LoyaltyClassResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyClass>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1LoyaltyClassResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1LoyaltyClassResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1LoyaltyClassResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyClass>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1LoyaltyClassResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1LoyaltyClassResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWalletobjectsV1LoyaltyClassResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/loyaltyClass/{resourceId}', 'PUT'] as const
}

export function getPutWalletobjectsV1LoyaltyClassResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.loyaltyClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['put']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWalletobjectsV1LoyaltyClassResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.loyaltyClass(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWalletobjectsV1LoyaltyClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['put']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWalletobjectsV1LoyaltyClassResourceIdMutationOptions<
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

export function getPatchWalletobjectsV1LoyaltyClassResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/loyaltyClass/{resourceId}', 'PATCH'] as const
}

export function getPatchWalletobjectsV1LoyaltyClassResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.loyaltyClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWalletobjectsV1LoyaltyClassResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .loyaltyClass(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWalletobjectsV1LoyaltyClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWalletobjectsV1LoyaltyClassResourceIdMutationOptions<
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

export function getPostWalletobjectsV1LoyaltyClassResourceIdAddMessageMutationKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/loyaltyClass/{resourceId}/addMessage',
    'POST',
  ] as const
}

export function getPostWalletobjectsV1LoyaltyClassResourceIdAddMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.loyaltyClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['addMessage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.walletobjects.v1.loyaltyClass>['addMessage']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.walletobjects.v1.loyaltyClass>['addMessage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1LoyaltyClassResourceIdAddMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .loyaltyClass(params)
        .addMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1LoyaltyClassResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.walletobjects.v1.loyaltyClass>['addMessage']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.walletobjects.v1.loyaltyClass>['addMessage']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.walletobjects.v1.loyaltyClass>['addMessage']['post']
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
  const mutationDefaults = getPostWalletobjectsV1LoyaltyClassResourceIdAddMessageMutationOptions<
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

export function getWalletobjectsV1LoyaltyObjectQueryKey(
  options?: Parameters<typeof client.walletobjects.v1.loyaltyObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/loyaltyObject', keyArgs] as const
}

export function getWalletobjectsV1LoyaltyObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.walletobjects.v1.loyaltyObject.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1LoyaltyObjectQueryKey>
  >({
    queryKey: getWalletobjectsV1LoyaltyObjectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1.loyaltyObject.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1LoyaltyObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1LoyaltyObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.loyaltyObject.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1LoyaltyObjectQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1LoyaltyObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1LoyaltyObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.loyaltyObject.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1LoyaltyObjectQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWalletobjectsV1LoyaltyObjectMutationKey() {
  return ['walletobjects', '/walletobjects/v1/loyaltyObject', 'POST'] as const
}

export function getPostWalletobjectsV1LoyaltyObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.walletobjects.v1.loyaltyObject.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.loyaltyObject.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1LoyaltyObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.loyaltyObject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1LoyaltyObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.walletobjects.v1.loyaltyObject.post>[0]
          options?: Parameters<typeof client.walletobjects.v1.loyaltyObject.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletobjectsV1LoyaltyObjectMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletobjectsV1LoyaltyObjectResourceIdQueryKey(
  params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0],
) {
  return ['walletobjects', '/walletobjects/v1/loyaltyObject/{resourceId}', params] as const
}

export function getWalletobjectsV1LoyaltyObjectResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0],
  options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1LoyaltyObjectResourceIdQueryKey>
  >({
    queryKey: getWalletobjectsV1LoyaltyObjectResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1
        .loyaltyObject(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1LoyaltyObjectResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1LoyaltyObjectResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1LoyaltyObjectResourceIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1LoyaltyObjectResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1LoyaltyObjectResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1LoyaltyObjectResourceIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWalletobjectsV1LoyaltyObjectResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/loyaltyObject/{resourceId}', 'PUT'] as const
}

export function getPutWalletobjectsV1LoyaltyObjectResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['put']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWalletobjectsV1LoyaltyObjectResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.loyaltyObject(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWalletobjectsV1LoyaltyObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['put']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWalletobjectsV1LoyaltyObjectResourceIdMutationOptions<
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

export function getPatchWalletobjectsV1LoyaltyObjectResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/loyaltyObject/{resourceId}', 'PATCH'] as const
}

export function getPatchWalletobjectsV1LoyaltyObjectResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWalletobjectsV1LoyaltyObjectResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .loyaltyObject(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWalletobjectsV1LoyaltyObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWalletobjectsV1LoyaltyObjectResourceIdMutationOptions<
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

export function getPostWalletobjectsV1LoyaltyObjectResourceIdAddMessageMutationKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/loyaltyObject/{resourceId}/addMessage',
    'POST',
  ] as const
}

export function getPostWalletobjectsV1LoyaltyObjectResourceIdAddMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['addMessage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.walletobjects.v1.loyaltyObject>['addMessage']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.walletobjects.v1.loyaltyObject>['addMessage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1LoyaltyObjectResourceIdAddMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .loyaltyObject(params)
        .addMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1LoyaltyObjectResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.walletobjects.v1.loyaltyObject>['addMessage']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.walletobjects.v1.loyaltyObject>['addMessage']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.walletobjects.v1.loyaltyObject>['addMessage']['post']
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
  const mutationDefaults = getPostWalletobjectsV1LoyaltyObjectResourceIdAddMessageMutationOptions<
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

export function getPostWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjectsMutationKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/loyaltyObject/{resourceId}/modifyLinkedOfferObjects',
    'POST',
  ] as const
}

export function getPostWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjectsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.walletobjects.v1.loyaltyObject>['modifyLinkedOfferObjects']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.walletobjects.v1.loyaltyObject
          >['modifyLinkedOfferObjects']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.walletobjects.v1.loyaltyObject>['modifyLinkedOfferObjects']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.walletobjects.v1.loyaltyObject>['modifyLinkedOfferObjects']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .loyaltyObject(params)
        .modifyLinkedOfferObjects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjects<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.walletobjects.v1.loyaltyObject>['modifyLinkedOfferObjects']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.walletobjects.v1.loyaltyObject
              >['modifyLinkedOfferObjects']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.walletobjects.v1.loyaltyObject
            >['modifyLinkedOfferObjects']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.walletobjects.v1.loyaltyObject
            >['modifyLinkedOfferObjects']['post']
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
  const mutationDefaults =
    getPostWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjectsMutationOptions<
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

export function getWalletobjectsV1OfferClassQueryKey(
  options?: Parameters<typeof client.walletobjects.v1.offerClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/offerClass', keyArgs] as const
}

export function getWalletobjectsV1OfferClassQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.walletobjects.v1.offerClass.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1OfferClassQueryKey>
  >({
    queryKey: getWalletobjectsV1OfferClassQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1.offerClass.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1OfferClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1OfferClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.offerClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWalletobjectsV1OfferClassQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1OfferClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1OfferClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.offerClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWalletobjectsV1OfferClassQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWalletobjectsV1OfferClassMutationKey() {
  return ['walletobjects', '/walletobjects/v1/offerClass', 'POST'] as const
}

export function getPostWalletobjectsV1OfferClassMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.walletobjects.v1.offerClass.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.offerClass.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1OfferClassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.offerClass.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1OfferClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.walletobjects.v1.offerClass.post>[0]
          options?: Parameters<typeof client.walletobjects.v1.offerClass.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletobjectsV1OfferClassMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletobjectsV1OfferClassResourceIdQueryKey(
  params: Parameters<typeof client.walletobjects.v1.offerClass>[0],
) {
  return ['walletobjects', '/walletobjects/v1/offerClass/{resourceId}', params] as const
}

export function getWalletobjectsV1OfferClassResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.offerClass>[0],
  options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1OfferClassResourceIdQueryKey>
  >({
    queryKey: getWalletobjectsV1OfferClassResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1
        .offerClass(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1OfferClassResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.offerClass>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1OfferClassResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1OfferClassResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1OfferClassResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.offerClass>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1OfferClassResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1OfferClassResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWalletobjectsV1OfferClassResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/offerClass/{resourceId}', 'PUT'] as const
}

export function getPutWalletobjectsV1OfferClassResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.offerClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['put']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWalletobjectsV1OfferClassResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.offerClass(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWalletobjectsV1OfferClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.offerClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['put']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWalletobjectsV1OfferClassResourceIdMutationOptions<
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

export function getPatchWalletobjectsV1OfferClassResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/offerClass/{resourceId}', 'PATCH'] as const
}

export function getPatchWalletobjectsV1OfferClassResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.offerClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWalletobjectsV1OfferClassResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.offerClass(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWalletobjectsV1OfferClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.offerClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWalletobjectsV1OfferClassResourceIdMutationOptions<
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

export function getPostWalletobjectsV1OfferClassResourceIdAddMessageMutationKey() {
  return ['walletobjects', '/walletobjects/v1/offerClass/{resourceId}/addMessage', 'POST'] as const
}

export function getPostWalletobjectsV1OfferClassResourceIdAddMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.offerClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['addMessage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.walletobjects.v1.offerClass>['addMessage']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.walletobjects.v1.offerClass>['addMessage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1OfferClassResourceIdAddMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .offerClass(params)
        .addMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1OfferClassResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.offerClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['addMessage']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.walletobjects.v1.offerClass>['addMessage']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.walletobjects.v1.offerClass>['addMessage']['post']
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
  const mutationDefaults = getPostWalletobjectsV1OfferClassResourceIdAddMessageMutationOptions<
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

export function getWalletobjectsV1OfferObjectQueryKey(
  options?: Parameters<typeof client.walletobjects.v1.offerObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/offerObject', keyArgs] as const
}

export function getWalletobjectsV1OfferObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.walletobjects.v1.offerObject.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1OfferObjectQueryKey>
  >({
    queryKey: getWalletobjectsV1OfferObjectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1.offerObject.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1OfferObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1OfferObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.offerObject.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWalletobjectsV1OfferObjectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1OfferObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1OfferObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.offerObject.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWalletobjectsV1OfferObjectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWalletobjectsV1OfferObjectMutationKey() {
  return ['walletobjects', '/walletobjects/v1/offerObject', 'POST'] as const
}

export function getPostWalletobjectsV1OfferObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.walletobjects.v1.offerObject.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.offerObject.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1OfferObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.offerObject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1OfferObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.walletobjects.v1.offerObject.post>[0]
          options?: Parameters<typeof client.walletobjects.v1.offerObject.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletobjectsV1OfferObjectMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletobjectsV1OfferObjectResourceIdQueryKey(
  params: Parameters<typeof client.walletobjects.v1.offerObject>[0],
) {
  return ['walletobjects', '/walletobjects/v1/offerObject/{resourceId}', params] as const
}

export function getWalletobjectsV1OfferObjectResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.offerObject>[0],
  options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1OfferObjectResourceIdQueryKey>
  >({
    queryKey: getWalletobjectsV1OfferObjectResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1
        .offerObject(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1OfferObjectResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.offerObject>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1OfferObjectResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1OfferObjectResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1OfferObjectResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.offerObject>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1OfferObjectResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1OfferObjectResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWalletobjectsV1OfferObjectResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/offerObject/{resourceId}', 'PUT'] as const
}

export function getPutWalletobjectsV1OfferObjectResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.offerObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['put']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWalletobjectsV1OfferObjectResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.offerObject(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWalletobjectsV1OfferObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.offerObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['put']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWalletobjectsV1OfferObjectResourceIdMutationOptions<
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

export function getPatchWalletobjectsV1OfferObjectResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/offerObject/{resourceId}', 'PATCH'] as const
}

export function getPatchWalletobjectsV1OfferObjectResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.offerObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWalletobjectsV1OfferObjectResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.offerObject(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWalletobjectsV1OfferObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.offerObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWalletobjectsV1OfferObjectResourceIdMutationOptions<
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

export function getPostWalletobjectsV1OfferObjectResourceIdAddMessageMutationKey() {
  return ['walletobjects', '/walletobjects/v1/offerObject/{resourceId}/addMessage', 'POST'] as const
}

export function getPostWalletobjectsV1OfferObjectResourceIdAddMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.offerObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['addMessage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.walletobjects.v1.offerObject>['addMessage']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.walletobjects.v1.offerObject>['addMessage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1OfferObjectResourceIdAddMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .offerObject(params)
        .addMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1OfferObjectResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.offerObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['addMessage']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.walletobjects.v1.offerObject>['addMessage']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.walletobjects.v1.offerObject>['addMessage']['post']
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
  const mutationDefaults = getPostWalletobjectsV1OfferObjectResourceIdAddMessageMutationOptions<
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

export function getWalletobjectsV1PermissionsResourceIdQueryKey(
  params: Parameters<typeof client.walletobjects.v1.permissions>[0],
) {
  return ['walletobjects', '/walletobjects/v1/permissions/{resourceId}', params] as const
}

export function getWalletobjectsV1PermissionsResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.permissions>[0],
  options?: Parameters<ReturnType<typeof client.walletobjects.v1.permissions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1PermissionsResourceIdQueryKey>
  >({
    queryKey: getWalletobjectsV1PermissionsResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1
        .permissions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1PermissionsResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.permissions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1PermissionsResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.permissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1PermissionsResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1PermissionsResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.permissions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1PermissionsResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.permissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1PermissionsResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWalletobjectsV1PermissionsResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/permissions/{resourceId}', 'PUT'] as const
}

export function getPutWalletobjectsV1PermissionsResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.permissions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.permissions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.permissions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWalletobjectsV1PermissionsResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.permissions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWalletobjectsV1PermissionsResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.permissions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.permissions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.permissions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWalletobjectsV1PermissionsResourceIdMutationOptions<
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

export function getPostWalletobjectsV1PrivateContentUploadPrivateDataMutationKey() {
  return ['walletobjects', '/walletobjects/v1/privateContent/uploadPrivateData', 'POST'] as const
}

export function getPostWalletobjectsV1PrivateContentUploadPrivateDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.walletobjects.v1.privateContent.uploadPrivateData.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.privateContent.uploadPrivateData.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.walletobjects.v1.privateContent.uploadPrivateData.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.privateContent.uploadPrivateData.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1PrivateContentUploadPrivateDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.privateContent.uploadPrivateData.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1PrivateContentUploadPrivateData<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.walletobjects.v1.privateContent.uploadPrivateData.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.privateContent.uploadPrivateData.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.walletobjects.v1.privateContent.uploadPrivateData.post>[0]
          options?: Parameters<
            typeof client.walletobjects.v1.privateContent.uploadPrivateData.post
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
  const mutationDefaults = getPostWalletobjectsV1PrivateContentUploadPrivateDataMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWalletobjectsV1PrivateContentIssuerIdUploadPrivateImageMutationKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/privateContent/{issuerId}/uploadPrivateImage',
    'POST',
  ] as const
}

export function getPostWalletobjectsV1PrivateContentIssuerIdUploadPrivateImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.walletobjects.v1.privateContent>['uploadPrivateImage']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.privateContent>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.walletobjects.v1.privateContent>['uploadPrivateImage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.walletobjects.v1.privateContent>['uploadPrivateImage']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.walletobjects.v1.privateContent>['uploadPrivateImage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1PrivateContentIssuerIdUploadPrivateImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .privateContent(params)
        .uploadPrivateImage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1PrivateContentIssuerIdUploadPrivateImage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.walletobjects.v1.privateContent>['uploadPrivateImage']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.privateContent>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.walletobjects.v1.privateContent
              >['uploadPrivateImage']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.walletobjects.v1.privateContent>['uploadPrivateImage']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.walletobjects.v1.privateContent>['uploadPrivateImage']['post']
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
  const mutationDefaults =
    getPostWalletobjectsV1PrivateContentIssuerIdUploadPrivateImageMutationOptions<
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

export function getPostWalletobjectsV1SmartTapMutationKey() {
  return ['walletobjects', '/walletobjects/v1/smartTap', 'POST'] as const
}

export function getPostWalletobjectsV1SmartTapMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.smartTap.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.smartTap.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.walletobjects.v1.smartTap.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.smartTap.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1SmartTapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.smartTap.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1SmartTap<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.smartTap.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.smartTap.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.walletobjects.v1.smartTap.post>[0]
          options?: Parameters<typeof client.walletobjects.v1.smartTap.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletobjectsV1SmartTapMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletobjectsV1TransitClassQueryKey(
  options?: Parameters<typeof client.walletobjects.v1.transitClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/transitClass', keyArgs] as const
}

export function getWalletobjectsV1TransitClassQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.walletobjects.v1.transitClass.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1TransitClassQueryKey>
  >({
    queryKey: getWalletobjectsV1TransitClassQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1.transitClass.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1TransitClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1TransitClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.transitClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1TransitClassQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1TransitClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1TransitClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.transitClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1TransitClassQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWalletobjectsV1TransitClassMutationKey() {
  return ['walletobjects', '/walletobjects/v1/transitClass', 'POST'] as const
}

export function getPostWalletobjectsV1TransitClassMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.walletobjects.v1.transitClass.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.transitClass.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1TransitClassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.transitClass.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1TransitClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.walletobjects.v1.transitClass.post>[0]
          options?: Parameters<typeof client.walletobjects.v1.transitClass.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletobjectsV1TransitClassMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletobjectsV1TransitClassResourceIdQueryKey(
  params: Parameters<typeof client.walletobjects.v1.transitClass>[0],
) {
  return ['walletobjects', '/walletobjects/v1/transitClass/{resourceId}', params] as const
}

export function getWalletobjectsV1TransitClassResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.transitClass>[0],
  options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1TransitClassResourceIdQueryKey>
  >({
    queryKey: getWalletobjectsV1TransitClassResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1
        .transitClass(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1TransitClassResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.transitClass>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1TransitClassResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1TransitClassResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1TransitClassResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.transitClass>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1TransitClassResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1TransitClassResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWalletobjectsV1TransitClassResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/transitClass/{resourceId}', 'PUT'] as const
}

export function getPutWalletobjectsV1TransitClassResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.transitClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['put']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWalletobjectsV1TransitClassResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.transitClass(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWalletobjectsV1TransitClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.transitClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['put']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWalletobjectsV1TransitClassResourceIdMutationOptions<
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

export function getPatchWalletobjectsV1TransitClassResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/transitClass/{resourceId}', 'PATCH'] as const
}

export function getPatchWalletobjectsV1TransitClassResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.transitClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWalletobjectsV1TransitClassResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .transitClass(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWalletobjectsV1TransitClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.transitClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWalletobjectsV1TransitClassResourceIdMutationOptions<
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

export function getPostWalletobjectsV1TransitClassResourceIdAddMessageMutationKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/transitClass/{resourceId}/addMessage',
    'POST',
  ] as const
}

export function getPostWalletobjectsV1TransitClassResourceIdAddMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.transitClass>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['addMessage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.walletobjects.v1.transitClass>['addMessage']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.walletobjects.v1.transitClass>['addMessage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1TransitClassResourceIdAddMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .transitClass(params)
        .addMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1TransitClassResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.transitClass>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.walletobjects.v1.transitClass>['addMessage']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.walletobjects.v1.transitClass>['addMessage']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.walletobjects.v1.transitClass>['addMessage']['post']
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
  const mutationDefaults = getPostWalletobjectsV1TransitClassResourceIdAddMessageMutationOptions<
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

export function getWalletobjectsV1TransitObjectQueryKey(
  options?: Parameters<typeof client.walletobjects.v1.transitObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/transitObject', keyArgs] as const
}

export function getWalletobjectsV1TransitObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.walletobjects.v1.transitObject.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1TransitObjectQueryKey>
  >({
    queryKey: getWalletobjectsV1TransitObjectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1.transitObject.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1TransitObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1TransitObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.transitObject.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1TransitObjectQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1TransitObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1TransitObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.walletobjects.v1.transitObject.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1TransitObjectQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWalletobjectsV1TransitObjectMutationKey() {
  return ['walletobjects', '/walletobjects/v1/transitObject', 'POST'] as const
}

export function getPostWalletobjectsV1TransitObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.walletobjects.v1.transitObject.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.transitObject.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1TransitObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.transitObject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1TransitObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.walletobjects.v1.transitObject.post>[0]
          options?: Parameters<typeof client.walletobjects.v1.transitObject.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWalletobjectsV1TransitObjectMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWalletobjectsV1TransitObjectResourceIdQueryKey(
  params: Parameters<typeof client.walletobjects.v1.transitObject>[0],
) {
  return ['walletobjects', '/walletobjects/v1/transitObject/{resourceId}', params] as const
}

export function getWalletobjectsV1TransitObjectResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.transitObject>[0],
  options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletobjectsV1TransitObjectResourceIdQueryKey>
  >({
    queryKey: getWalletobjectsV1TransitObjectResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.walletobjects.v1
        .transitObject(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWalletobjectsV1TransitObjectResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.transitObject>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1TransitObjectResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWalletobjectsV1TransitObjectResourceIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletobjectsV1TransitObjectResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.transitObject>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletobjectsV1TransitObjectResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWalletobjectsV1TransitObjectResourceIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWalletobjectsV1TransitObjectResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/transitObject/{resourceId}', 'PUT'] as const
}

export function getPutWalletobjectsV1TransitObjectResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.transitObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['put']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWalletobjectsV1TransitObjectResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1.transitObject(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWalletobjectsV1TransitObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.transitObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['put']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWalletobjectsV1TransitObjectResourceIdMutationOptions<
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

export function getPatchWalletobjectsV1TransitObjectResourceIdMutationKey() {
  return ['walletobjects', '/walletobjects/v1/transitObject/{resourceId}', 'PATCH'] as const
}

export function getPatchWalletobjectsV1TransitObjectResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.transitObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWalletobjectsV1TransitObjectResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .transitObject(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWalletobjectsV1TransitObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.transitObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWalletobjectsV1TransitObjectResourceIdMutationOptions<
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

export function getPostWalletobjectsV1TransitObjectResourceIdAddMessageMutationKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/transitObject/{resourceId}/addMessage',
    'POST',
  ] as const
}

export function getPostWalletobjectsV1TransitObjectResourceIdAddMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.walletobjects.v1.transitObject>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['addMessage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.walletobjects.v1.transitObject>['addMessage']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.walletobjects.v1.transitObject>['addMessage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletobjectsV1TransitObjectResourceIdAddMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.walletobjects.v1
        .transitObject(params)
        .addMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletobjectsV1TransitObjectResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['addMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.walletobjects.v1.transitObject>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.walletobjects.v1.transitObject>['addMessage']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.walletobjects.v1.transitObject>['addMessage']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.walletobjects.v1.transitObject>['addMessage']['post']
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
  const mutationDefaults = getPostWalletobjectsV1TransitObjectResourceIdAddMessageMutationOptions<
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
