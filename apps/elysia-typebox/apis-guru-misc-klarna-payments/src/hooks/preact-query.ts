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

export function getPaymentsKey() {
  return ['payments'] as const
}

export function getDeletePaymentsV1AuthorizationsAuthorizationTokenMutationKey() {
  return ['payments', '/payments/v1/authorizations/{authorizationToken}', 'DELETE'] as const
}

export function getDeletePaymentsV1AuthorizationsAuthorizationTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.v1.authorizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.payments.v1.authorizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payments.v1.authorizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.payments.v1.authorizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.payments.v1.authorizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePaymentsV1AuthorizationsAuthorizationTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments.v1.authorizations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePaymentsV1AuthorizationsAuthorizationToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.v1.authorizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.payments.v1.authorizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payments.v1.authorizations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.payments.v1.authorizations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.payments.v1.authorizations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePaymentsV1AuthorizationsAuthorizationTokenMutationOptions<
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

export function getPostPaymentsV1AuthorizationsAuthorizationTokenCustomerTokenMutationKey() {
  return [
    'payments',
    '/payments/v1/authorizations/{authorizationToken}/customer-token',
    'POST',
  ] as const
}

export function getPostPaymentsV1AuthorizationsAuthorizationTokenCustomerTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payments.v1.authorizations>['customer-token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.payments.v1.authorizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.payments.v1.authorizations>['customer-token']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.payments.v1.authorizations>['customer-token']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.payments.v1.authorizations>['customer-token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsV1AuthorizationsAuthorizationTokenCustomerTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments.v1
        .authorizations(params)
        ['customer-token'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentsV1AuthorizationsAuthorizationTokenCustomerToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payments.v1.authorizations>['customer-token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.payments.v1.authorizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.payments.v1.authorizations>['customer-token']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.payments.v1.authorizations>['customer-token']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.payments.v1.authorizations>['customer-token']['post']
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
    getPostPaymentsV1AuthorizationsAuthorizationTokenCustomerTokenMutationOptions<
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

export function getPostPaymentsV1AuthorizationsAuthorizationTokenOrderMutationKey() {
  return ['payments', '/payments/v1/authorizations/{authorizationToken}/order', 'POST'] as const
}

export function getPostPaymentsV1AuthorizationsAuthorizationTokenOrderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payments.v1.authorizations>['order']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.payments.v1.authorizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payments.v1.authorizations>['order']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.payments.v1.authorizations>['order']['post']>[0]
      options?: Parameters<ReturnType<typeof client.payments.v1.authorizations>['order']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsV1AuthorizationsAuthorizationTokenOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments.v1
        .authorizations(params)
        .order.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentsV1AuthorizationsAuthorizationTokenOrder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payments.v1.authorizations>['order']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.payments.v1.authorizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.payments.v1.authorizations>['order']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.payments.v1.authorizations>['order']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.payments.v1.authorizations>['order']['post']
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
  const mutationDefaults = getPostPaymentsV1AuthorizationsAuthorizationTokenOrderMutationOptions<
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

export function getPostPaymentsV1SessionsMutationKey() {
  return ['payments', '/payments/v1/sessions', 'POST'] as const
}

export function getPostPaymentsV1SessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.v1.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payments.v1.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payments.v1.sessions.post>[0]
      options?: Parameters<typeof client.payments.v1.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsV1SessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments.v1.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentsV1Sessions<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.v1.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.payments.v1.sessions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.payments.v1.sessions.post>[0]
          options?: Parameters<typeof client.payments.v1.sessions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentsV1SessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaymentsV1SessionsSessionIdQueryKey(
  params: Parameters<typeof client.payments.v1.sessions>[0],
) {
  return ['payments', '/payments/v1/sessions/{session_id}', params] as const
}

export function getPaymentsV1SessionsSessionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.v1.sessions>[0],
  options?: Parameters<ReturnType<typeof client.payments.v1.sessions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentsV1SessionsSessionIdQueryKey>
  >({
    queryKey: getPaymentsV1SessionsSessionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payments.v1
        .sessions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentsV1SessionsSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.v1.sessions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentsV1SessionsSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payments.v1.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPaymentsV1SessionsSessionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePaymentsV1SessionsSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.v1.sessions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentsV1SessionsSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payments.v1.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPaymentsV1SessionsSessionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPaymentsV1SessionsSessionIdMutationKey() {
  return ['payments', '/payments/v1/sessions/{session_id}', 'POST'] as const
}

export function getPostPaymentsV1SessionsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.payments.v1.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.payments.v1.sessions>['post']>[0]
      options?: Parameters<ReturnType<typeof client.payments.v1.sessions>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsV1SessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments.v1.sessions(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentsV1SessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.payments.v1.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.payments.v1.sessions>['post']>[0]
          options?: Parameters<ReturnType<typeof client.payments.v1.sessions>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentsV1SessionsSessionIdMutationOptions<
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
