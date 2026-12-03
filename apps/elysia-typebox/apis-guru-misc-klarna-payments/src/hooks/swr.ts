import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getPaymentsKey() {
  return ['payments'] as const
}

export function getDeletePaymentsV1AuthorizationsAuthorizationTokenKey() {
  return ['payments', '/payments/v1/authorizations/{authorizationToken}', 'DELETE'] as const
}

export function useDeletePaymentsV1AuthorizationsAuthorizationToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.v1.authorizations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.v1.authorizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.v1.authorizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.payments.v1.authorizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.payments.v1.authorizations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePaymentsV1AuthorizationsAuthorizationTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.v1.authorizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.payments.v1.authorizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.payments.v1.authorizations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.payments.v1.authorizations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.payments.v1.authorizations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.payments.v1
          .authorizations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentsV1AuthorizationsAuthorizationTokenCustomerTokenKey() {
  return [
    'payments',
    '/payments/v1/authorizations/{authorizationToken}/customer-token',
    'POST',
  ] as const
}

export function usePostPaymentsV1AuthorizationsAuthorizationTokenCustomerToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payments.v1.authorizations>['customer-token']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.v1.authorizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.payments.v1.authorizations>['customer-token']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.payments.v1.authorizations>['customer-token']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.payments.v1.authorizations>['customer-token']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsV1AuthorizationsAuthorizationTokenCustomerTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.payments.v1.authorizations>['customer-token']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.payments.v1.authorizations>['customer-token']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.payments.v1.authorizations>['customer-token']['post']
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
              ReturnType<typeof client.payments.v1.authorizations>['customer-token']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.payments.v1.authorizations>['customer-token']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.payments.v1
          .authorizations(params)
          ['customer-token'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentsV1AuthorizationsAuthorizationTokenOrderKey() {
  return ['payments', '/payments/v1/authorizations/{authorizationToken}/order', 'POST'] as const
}

export function usePostPaymentsV1AuthorizationsAuthorizationTokenOrder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payments.v1.authorizations>['order']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.v1.authorizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.v1.authorizations>['order']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payments.v1.authorizations>['order']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.payments.v1.authorizations>['order']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsV1AuthorizationsAuthorizationTokenOrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.v1.authorizations>['order']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payments.v1.authorizations>['order']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.payments.v1.authorizations>['order']['post']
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
              ReturnType<typeof client.payments.v1.authorizations>['order']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.payments.v1.authorizations>['order']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.payments.v1
          .authorizations(params)
          .order.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentsV1SessionsKey() {
  return ['payments', '/payments/v1/sessions', 'POST'] as const
}

export function usePostPaymentsV1Sessions<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.v1.sessions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.payments.v1.sessions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payments.v1.sessions.post>[0]
      options?: Parameters<typeof client.payments.v1.sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsV1SessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.payments.v1.sessions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payments.v1.sessions.post>[0]
        options?: Parameters<typeof client.payments.v1.sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payments.v1.sessions.post>[0]
            options?: Parameters<typeof client.payments.v1.sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payments.v1.sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentsV1SessionsSessionIdKey(
  params: Parameters<typeof client.payments.v1.sessions>[0],
) {
  return ['payments', '/payments/v1/sessions/{session_id}', params] as const
}

export function useGetPaymentsV1SessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.v1.sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.payments.v1.sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsV1SessionsSessionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payments.v1.sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentsV1SessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.v1.sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.payments.v1.sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsV1SessionsSessionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payments.v1.sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPaymentsV1SessionsSessionIdKey() {
  return ['payments', '/payments/v1/sessions/{session_id}', 'POST'] as const
}

export function usePostPaymentsV1SessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.v1.sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payments.v1.sessions>['post']>[0]
        options?: Parameters<ReturnType<typeof client.payments.v1.sessions>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsV1SessionsSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.v1.sessions>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payments.v1.sessions>['post']>[0]
        options?: Parameters<ReturnType<typeof client.payments.v1.sessions>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.payments.v1.sessions>['post']>[0]
            options?: Parameters<ReturnType<typeof client.payments.v1.sessions>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.payments.v1
          .sessions(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
